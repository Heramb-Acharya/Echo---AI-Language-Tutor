/**
 * vapi-analysis.ts
 *
 * Post-call analysis pipeline.
 * Called by the Vapi webhook after a call ends.
 * Analyses the transcript and writes all analytics rows to the DB.
 */

import { randomUUID } from "crypto";
import { eq, and } from "drizzle-orm";
import {
  db,
  callSessionsTable,
  callTranscriptsTable,
  userProgressTable,
  userCoursesTable,
  vocabularyEncountersTable,
  userWeakSpotsTable,
  confidenceSnapshotsTable,
  missionsTable,
  vocabularyTable,
} from "@workspace/db";
import { logger } from "./logger.js";

interface TranscriptMessage {
  role: "user" | "assistant";
  message?: string;
  text?: string;
  time?: number;
  secondsFromStart?: number;
}

interface VapiCallPayload {
  id: string;                    // Vapi call ID
  status: string;
  startedAt?: string;
  endedAt?: string;
  durationSeconds?: number;
  transcript?: string;           // raw full transcript text
  messages?: TranscriptMessage[];
  analysis?: {
    summary?: string;
    successEvaluation?: string;
  };
  artifact?: {
    messages?: TranscriptMessage[];
  };
}

/** Entry point called from the webhook route */
export async function processCallWebhook(payload: VapiCallPayload): Promise<void> {
  const vapiCallId = payload.id;

  // 1. Find the call_session row by vapi_call_id
  const sessions = await db
    .select()
    .from(callSessionsTable)
    .where(eq(callSessionsTable.vapiCallId, String(vapiCallId)))
    .limit(1);

  if (sessions.length === 0) {
    logger.warn({ vapiCallId }, "Webhook received for unknown vapi_call_id — ignoring");
    return;
  }

  const session = sessions[0]!;
  const callId = session.id;
  const userId = session.userId;
  const missionId = session.missionId;

  // Extract the messages array from wherever Vapi puts them
  const messages: TranscriptMessage[] =
    payload.artifact?.messages || payload.messages || [];

  const userMessages = messages.filter((m) => m.role === "user");
  const assistantMessages = messages.filter((m) => m.role === "assistant");

  // 2. Archive full transcript
  logger.info({ callId, messageCount: messages.length }, "Archiving transcript");
  for (const msg of messages) {
    const text = msg.message || msg.text || "";
    if (!text.trim()) continue;
    await db.insert(callTranscriptsTable).values({
      id: randomUUID(),
      callId,
      role: msg.role,
      content: text,
      timestamp: msg.secondsFromStart ?? msg.time ?? 0,
    });
  }

  // 3. Run analysis
  const analysis = analyseTranscript(userMessages, assistantMessages);

  // 4. Update call_sessions with final data
  const endedAt = payload.endedAt ? new Date(payload.endedAt) : new Date();
  const startedAt = payload.startedAt ? new Date(payload.startedAt) : session.startedAt;
  const duration =
    payload.durationSeconds ??
    (startedAt ? Math.round((endedAt.getTime() - startedAt.getTime()) / 1000) : null);

  const xpEarned = computeXp(analysis.score);

  await db
    .update(callSessionsTable)
    .set({
      status: "completed",
      endedAt,
      durationSeconds: duration,
      xpEarned,
      score: analysis.score,
      feedback: analysis.feedback,
    })
    .where(eq(callSessionsTable.id, callId));

  logger.info({ callId, score: analysis.score, xpEarned }, "call_sessions updated");

  // 5. Write confidence snapshot
  await db.insert(confidenceSnapshotsTable).values({
    id: randomUUID(),
    userId,
    callId,
    estimatedConfidence: analysis.confidenceScore,
    languageFallbackCount: analysis.fallbackCount,
    reteachEventsCount: analysis.reteachCount,
    avgResponseLengthWords: analysis.avgResponseWords,
    notes: analysis.feedback,
  }).onConflictDoNothing();

  // 6. Fetch the vocabulary that was supposed to be covered in this mission
  const missionVocab = await db
    .select()
    .from(vocabularyTable)
    .where(eq(vocabularyTable.missionId, String(missionId)));

  // 7. Log vocabulary encounters based on what the user actually said
  const userText = userMessages.map((m) => (m.message || m.text || "").toLowerCase()).join(" ");

  for (const vocab of missionVocab) {
    const wordLower = vocab.word.toLowerCase();
    const attempted = userText.includes(wordLower) || userText.includes(vocab.translation.toLowerCase());

    // Simple correctness heuristic: if the word appears multiple times → likely correct
    const occurrences = (userText.match(new RegExp(wordLower, "g")) || []).length;
    const wasCorrect = attempted ? occurrences >= 1 : null;

    await db.insert(vocabularyEncountersTable).values({
      id: randomUUID(),
      userId,
      callId,
      wordOrPhrase: vocab.word,
      targetLanguage: vocab.translation,
      userAttempted: attempted,
      wasCorrect,
    });

    // 8. Upsert weak spots for words the user didn't attempt or got wrong
    if (!attempted || wasCorrect === false) {
      const existing = await db
        .select()
        .from(userWeakSpotsTable)
        .where(
          and(
            eq(userWeakSpotsTable.userId, userId),
            eq(userWeakSpotsTable.wordOrPhrase, vocab.word)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        await db
          .update(userWeakSpotsTable)
          .set({
            struggleCount: existing[0]!.struggleCount + 1,
            lastEncounteredAt: new Date(),
            lastCallId: callId,
          })
          .where(eq(userWeakSpotsTable.id, existing[0]!.id));
      } else {
        await db.insert(userWeakSpotsTable).values({
          id: randomUUID(),
          userId,
          targetLanguage: vocab.translation,
          wordOrPhrase: vocab.word,
          struggleCount: 1,
          lastCallId: callId,
        });
      }
    }
  }

  // 9. Mark mission as completed in user_progress
  const existingProgress = await db
    .select()
    .from(userProgressTable)
    .where(
      and(
        eq(userProgressTable.userId, userId),
        eq(userProgressTable.missionId, missionId)
      )
    )
    .limit(1);

  if (existingProgress.length > 0) {
    await db
      .update(userProgressTable)
      .set({ status: "completed", completedAt: new Date() })
      .where(eq(userProgressTable.id, existingProgress[0]!.id));
  } else {
    await db.insert(userProgressTable).values({
      id: randomUUID(),
      userId,
      missionId,
      status: "completed",
      completedAt: new Date(),
    });
  }

  // 10. Update course XP
  const mission = await db
    .select()
    .from(missionsTable)
    .where(eq(missionsTable.id, missionId))
    .limit(1);

  if (mission.length > 0) {
    const courseId = mission[0]!.courseId;
    const existingCourse = await db
      .select()
      .from(userCoursesTable)
      .where(
        and(
          eq(userCoursesTable.userId, userId),
          eq(userCoursesTable.courseId, courseId)
        )
      )
      .limit(1);

    if (existingCourse.length > 0) {
      await db
        .update(userCoursesTable)
        .set({
          xpEarned: existingCourse[0]!.xpEarned + xpEarned,
          lastActivityAt: new Date(),
        })
        .where(eq(userCoursesTable.id, existingCourse[0]!.id));
    }
  }

  logger.info({ callId, userId }, "Post-call analysis pipeline complete");
}

// ─────────────────────────────────────────────────────────────────
// Analysis helpers
// ─────────────────────────────────────────────────────────────────

interface AnalysisResult {
  score: number;           // 0–100
  confidenceScore: number; // 0–1
  fallbackCount: number;
  reteachCount: number;
  avgResponseWords: number;
  feedback: string;
}

function analyseTranscript(
  userMessages: TranscriptMessage[],
  assistantMessages: TranscriptMessage[]
): AnalysisResult {
  if (userMessages.length === 0) {
    return {
      score: 0,
      confidenceScore: 0,
      fallbackCount: 0,
      reteachCount: 0,
      avgResponseWords: 0,
      feedback: "No user speech detected in this call.",
    };
  }

  // Avg words per user response
  const wordCounts = userMessages.map(
    (m) => (m.message || m.text || "").split(/\s+/).filter(Boolean).length
  );
  const avgResponseWords =
    wordCounts.reduce((a, b) => a + b, 0) / wordCounts.length;

  // Count fallback (user spoke only English) — simplified heuristic:
  // a message is "fallback" if it contains no non-ASCII characters AND is not very short
  const fallbackCount = userMessages.filter((m) => {
    const text = m.message || m.text || "";
    return text.length > 3 && !/[^\u0000-\u007F]/.test(text) === false;
  }).length;

  // Count reteach events — times assistant said "try again" / "let's say" / "repeat"
  const reteachKeywords = ["try again", "let's say", "say it like", "repeat", "how would you say"];
  const reteachCount = assistantMessages.filter((m) => {
    const text = (m.message || m.text || "").toLowerCase();
    return reteachKeywords.some((kw) => text.includes(kw));
  }).length;

  // Participation score: how often did user respond vs assistant turns
  const participationRatio = Math.min(
    userMessages.length / Math.max(assistantMessages.length, 1),
    1
  );

  // Confidence score (0–1):
  const confidenceScore = Math.min(
    (participationRatio * 0.5) +
    (Math.min(avgResponseWords / 10, 1) * 0.3) +
    (Math.max(1 - reteachCount / 10, 0) * 0.2),
    1
  );

  // Final score (0–100)
  const score = Math.round(confidenceScore * 100);

  // Human-readable feedback
  const feedbackParts: string[] = [];
  if (score >= 80) feedbackParts.push("Excellent session! You spoke confidently and consistently.");
  else if (score >= 60) feedbackParts.push("Good effort! You engaged well with the material.");
  else if (score >= 40) feedbackParts.push("Decent start. Keep practising and you'll improve quickly.");
  else feedbackParts.push("This was a challenging session. Don't give up — try this mission again.");

  if (reteachCount > 3) feedbackParts.push(`The AI had to reteach ${reteachCount} times — focus on those phrases next time.`);
  if (avgResponseWords < 3) feedbackParts.push("Try to speak in fuller sentences for better practice.");

  return {
    score,
    confidenceScore,
    fallbackCount,
    reteachCount,
    avgResponseWords,
    feedback: feedbackParts.join(" "),
  };
}

function computeXp(score: number): number {
  if (score >= 90) return 80;
  if (score >= 75) return 60;
  if (score >= 50) return 45;
  if (score >= 25) return 30;
  return 15; // Participation XP even for a rough session
}
