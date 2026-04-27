import { Router } from "express";
import { randomUUID } from "crypto";
import { eq, and } from "drizzle-orm";
import { requireAuth } from "../lib/auth.js";
import { startVapiCall, getAssistantIdForLanguagePair } from "../lib/vapi.js";
import { buildSystemPrompt } from "../lib/vapi-prompts.js";
import { processCallWebhook } from "../lib/vapi-analysis.js";
import type { Request } from "express";
import { logger } from "../lib/logger.js";
import {
  db,
  callSessionsTable,
  callTranscriptsTable,
  missionsTable,
  coursesTable,
  sessionContextSnapshotsTable,
  confidenceSnapshotsTable,
  vocabularyEncountersTable,
  userWeakSpotsTable,
} from "@workspace/db";

const router = Router();
type AuthReq = Request & { userId: string };

// ─────────────────────────────────────────────────────────────────
// POST /calls/start
// User selects a mission and provides their phone number.
// Creates a call_session row, fires the Vapi outbound call,
// and records the context snapshot.
// ─────────────────────────────────────────────────────────────────
router.post("/start", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const { missionId, phoneNumber } = req.body;

  if (!missionId || !phoneNumber) {
    res.status(400).json({ error: "missionId and phoneNumber are required" });
    return;
  }

  // 1. Fetch mission and its parent course from DB
  const missions = await db
    .select()
    .from(missionsTable)
    .where(eq(missionsTable.id, String(missionId)))
    .limit(1);

  if (missions.length === 0) {
    res.status(404).json({ error: "Mission not found" });
    return;
  }
  const mission = missions[0]!;

  const courses = await db
    .select()
    .from(coursesTable)
    .where(eq(coursesTable.id, mission.courseId))
    .limit(1);

  if (courses.length === 0) {
    res.status(404).json({ error: "Course not found" });
    return;
  }
  const course = courses[0]!;

  // 2. Resolve the correct Vapi assistant for this language pair
  let assistantId: string;
  try {
    assistantId = getAssistantIdForLanguagePair(course.fromLanguage, course.toLanguage);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
    return;
  }

  // 3. Build the dynamic system prompt
  const systemPrompt = buildSystemPrompt({
    fromLanguage: course.fromLanguage,
    toLanguage: course.toLanguage,
    missionTitle: mission.title,
    scenario: mission.scenario,
    behavioralContext: mission.behavioralContext,
    knowledgeContext: mission.knowledgeContext,
    durationMinutes: mission.durationMinutes,
  });

  // 4. Create call_session row (status: initiating)
  const callId = randomUUID();
  await db.insert(callSessionsTable).values({
    id: callId,
    userId,
    missionId,
    status: "initiating",
    startedAt: new Date(),
  });

  // 5. Store the context snapshot for research reproducibility
  await db.insert(sessionContextSnapshotsTable).values({
    id: randomUUID(),
    callId,
    contextJson: JSON.stringify({
      fromLanguage: course.fromLanguage,
      toLanguage: course.toLanguage,
      missionId,
      missionTitle: mission.title,
      promptLength: systemPrompt.length,
    }),
  });

  logger.info(
    { callId, missionId, missionTitle: mission.title, lang: `${course.fromLanguage}-${course.toLanguage}` },
    "Starting Vapi call"
  );

  // 6. Fire the outbound Vapi call
  let vapiResult: { id: string; status: string };
  try {
    vapiResult = await startVapiCall({
      phoneNumber,
      assistantId,
      systemPrompt,
      variableValues: {
        missionTitle: mission.title,
        scenario: mission.scenario,
      },
    });
  } catch (err: any) {
    // Mark session as failed in DB
    await db
      .update(callSessionsTable)
      .set({ status: "failed" })
      .where(eq(callSessionsTable.id, callId));

    logger.error({ err, callId }, "Failed to start Vapi call");
    res.status(500).json({ error: `Failed to initiate call: ${err.message || err}` });
    return;
  }

  // 7. Persist the Vapi call ID so the webhook can find this row later
  await db
    .update(callSessionsTable)
    .set({ vapiCallId: vapiResult.id, status: "ringing" })
    .where(eq(callSessionsTable.id, callId));

  res.json({
    id: callId,
    vapiCallId: vapiResult.id,
    missionId,
    missionTitle: mission.title,
    status: "ringing",
    startedAt: new Date().toISOString(),
  });
});

// ─────────────────────────────────────────────────────────────────
// GET /calls/history
// Returns the authenticated user's completed call history.
// ─────────────────────────────────────────────────────────────────
router.get("/history", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;

  const sessions = await db
    .select()
    .from(callSessionsTable)
    .where(eq(callSessionsTable.userId, userId));

  res.json(
    sessions.map((s) => ({
      id: s.id,
      missionId: s.missionId,
      vapiCallId: s.vapiCallId,
      status: s.status,
      score: s.score,
      xpEarned: s.xpEarned,
      durationSeconds: s.durationSeconds,
      startedAt: s.startedAt?.toISOString() ?? null,
      endedAt: s.endedAt?.toISOString() ?? null,
      feedback: s.feedback,
    }))
  );
});

// ─────────────────────────────────────────────────────────────────
// GET /calls/:callId
// Returns live status of a specific call.
// ─────────────────────────────────────────────────────────────────
router.get("/:callId", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const callId = String(req.params.callId);

  const sessions = await db
    .select()
    .from(callSessionsTable)
    .where(and(eq(callSessionsTable.id, String(callId)), eq(callSessionsTable.userId, String(userId))))
    .limit(1);

  if (sessions.length === 0) {
    res.status(404).json({ error: "Call not found" });
    return;
  }

  const s = sessions[0]!;
  res.json({
    id: s.id,
    missionId: s.missionId,
    vapiCallId: s.vapiCallId,
    status: s.status,
    score: s.score,
    xpEarned: s.xpEarned,
    durationSeconds: s.durationSeconds,
    startedAt: s.startedAt?.toISOString() ?? null,
    endedAt: s.endedAt?.toISOString() ?? null,
    feedback: s.feedback,
  });
});

// ─────────────────────────────────────────────────────────────────
// GET /calls/:callId/review
// Full post-call review including transcript, vocab, and analytics.
// ─────────────────────────────────────────────────────────────────
router.get("/:callId/review", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const callId = String(req.params.callId);

  const sessions = await db
    .select()
    .from(callSessionsTable)
    .where(and(eq(callSessionsTable.id, String(callId)), eq(callSessionsTable.userId, String(userId))))
    .limit(1);

  if (sessions.length === 0) {
    res.status(404).json({ error: "Call not found" });
    return;
  }
  const s = sessions[0]!;

  // Fetch transcript
  const transcript = await db
    .select()
    .from(callTranscriptsTable)
    .where(eq(callTranscriptsTable.callId, String(callId)));

  // Fetch vocab encounters for this call
  const vocabEncounters = await db
    .select()
    .from(vocabularyEncountersTable)
    .where(eq(vocabularyEncountersTable.callId, String(callId)));

  // Fetch confidence snapshot
  const snapshots = await db
    .select()
    .from(confidenceSnapshotsTable)
    .where(eq(confidenceSnapshotsTable.callId, String(callId)))
    .limit(1);

  // Fetch mission details for the review
  const missions = await db
    .select()
    .from(missionsTable)
    .where(eq(missionsTable.id, s.missionId))
    .limit(1);

  res.json({
    callId,
    missionId: s.missionId,
    missionTitle: missions[0]?.title ?? "Unknown",
    status: s.status,
    score: s.score,
    xpEarned: s.xpEarned,
    durationSeconds: s.durationSeconds,
    feedback: s.feedback,
    startedAt: s.startedAt?.toISOString() ?? null,
    endedAt: s.endedAt?.toISOString() ?? null,
    transcript: transcript.map((t) => ({
      role: t.role,
      content: t.content,
      timestamp: t.timestamp,
    })),
    vocabularyUsed: vocabEncounters.map((v) => ({
      wordOrPhrase: v.wordOrPhrase,
      attempted: v.userAttempted,
      correct: v.wasCorrect,
    })),
    analytics: snapshots[0]
      ? {
          estimatedConfidence: snapshots[0].estimatedConfidence,
          languageFallbackCount: snapshots[0].languageFallbackCount,
          reteachEventsCount: snapshots[0].reteachEventsCount,
          avgResponseLengthWords: snapshots[0].avgResponseLengthWords,
          notes: snapshots[0].notes,
        }
      : null,
  });
});

// ─────────────────────────────────────────────────────────────────
// POST /calls/vapi/webhook
// Vapi sends a POST here at call end with the transcript + metadata.
// This is the heart of the analytics pipeline.
// ─────────────────────────────────────────────────────────────────
router.post("/vapi/webhook", async (req, res) => {
  // Acknowledge immediately — Vapi expects a fast 200
  res.json({ received: true });

  const { message } = req.body;

  if (!message) {
    logger.warn("Vapi webhook received with no message payload");
    return;
  }

  const { type, call } = message;

  logger.info({ type, vapiCallId: call?.id }, "Vapi webhook event");

  // We only care about the end-of-call event
  if (type !== "end-of-call-report") return;

  try {
    await processCallWebhook({
      id: call.id,
      status: call.status,
      startedAt: call.startedAt,
      endedAt: call.endedAt,
      durationSeconds: call.duration,
      transcript: call.transcript,
      messages: call.messages,
      artifact: message.artifact,
      analysis: message.analysis,
    });
  } catch (err) {
    logger.error({ err, vapiCallId: call?.id }, "Error in post-call analysis pipeline");
  }
});

export default router;
