import { Router } from "express";
import { randomUUID } from "crypto";
import { eq, and, desc } from "drizzle-orm";
import { db, callSessionsTable, callTranscriptsTable, missionsTable, profilesTable, userProgressTable, userCoursesTable } from "@workspace/db";
import { requireAuth } from "../lib/auth.js";
import { startVapiCall } from "../lib/vapi.js";
import type { Request } from "express";
import { logger } from "../lib/logger.js";

const router = Router();
type AuthReq = Request & { userId: string };

router.post("/start", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const { missionId, phoneNumber, vapiAssistantId } = req.body;

  if (!missionId || !phoneNumber || !vapiAssistantId) {
    res.status(400).json({ error: "missionId, phoneNumber, and vapiAssistantId are required" });
    return;
  }

  const missions = await db.select().from(missionsTable).where(eq(missionsTable.id, missionId)).limit(1);
  if (missions.length === 0) {
    res.status(404).json({ error: "Mission not found" });
    return;
  }

  const mission = missions[0]!;
  const callId = randomUUID();

  await db.insert(callSessionsTable).values({
    id: callId,
    userId,
    missionId,
    status: "initiating",
  });

  const knowledgeContext = JSON.stringify({
    missionTitle: mission.title,
    scenario: mission.scenario,
    knowledgeContext: mission.knowledgeContext,
    behavioralContext: mission.behavioralContext,
    durationMinutes: mission.durationMinutes,
  });

  try {
    const vapiResult = await startVapiCall({
      phoneNumber,
      assistantId: vapiAssistantId,
      assistantOverrides: {
        variableValues: {
          missionTitle: mission.title,
          scenario: mission.scenario,
          knowledgeContext,
        },
      },
    });

    await db.update(callSessionsTable)
      .set({ vapiCallId: vapiResult.id, status: "ringing", startedAt: new Date() })
      .where(eq(callSessionsTable.id, callId));

    res.json({
      id: callId,
      missionId,
      missionTitle: mission.title,
      status: "ringing",
      startedAt: new Date().toISOString(),
      endedAt: null,
      durationSeconds: null,
      xpEarned: null,
      score: null,
      vapiCallId: vapiResult.id,
    });
  } catch (err) {
    logger.error({ err }, "Failed to start Vapi call");
    await db.update(callSessionsTable)
      .set({ status: "failed" })
      .where(eq(callSessionsTable.id, callId));

    res.status(500).json({ error: "Failed to initiate call. Check your phone number and Vapi configuration." });
  }
});

router.get("/history", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const sessions = await db.select().from(callSessionsTable)
    .where(eq(callSessionsTable.userId, userId))
    .orderBy(desc(callSessionsTable.createdAt))
    .limit(20);

  const result = await Promise.all(sessions.map(async s => {
    const mission = await db.select().from(missionsTable).where(eq(missionsTable.id, s.missionId)).limit(1);
    return {
      id: s.id,
      missionId: s.missionId,
      missionTitle: mission[0]?.title || "Unknown Mission",
      status: s.status,
      startedAt: s.startedAt?.toISOString() || null,
      endedAt: s.endedAt?.toISOString() || null,
      durationSeconds: s.durationSeconds,
      xpEarned: s.xpEarned,
      score: s.score,
      vapiCallId: s.vapiCallId,
    };
  }));

  res.json(result);
});

router.get("/:callId", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const { callId } = req.params;

  const sessions = await db.select().from(callSessionsTable)
    .where(and(eq(callSessionsTable.id, callId), eq(callSessionsTable.userId, userId))).limit(1);

  if (sessions.length === 0) {
    res.status(404).json({ error: "Call session not found" });
    return;
  }

  const s = sessions[0]!;
  const mission = await db.select().from(missionsTable).where(eq(missionsTable.id, s.missionId)).limit(1);

  res.json({
    id: s.id,
    missionId: s.missionId,
    missionTitle: mission[0]?.title || "Unknown Mission",
    status: s.status,
    startedAt: s.startedAt?.toISOString() || null,
    endedAt: s.endedAt?.toISOString() || null,
    durationSeconds: s.durationSeconds,
    xpEarned: s.xpEarned,
    score: s.score,
    vapiCallId: s.vapiCallId,
  });
});

router.get("/:callId/review", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const { callId } = req.params;

  const sessions = await db.select().from(callSessionsTable)
    .where(and(eq(callSessionsTable.id, callId), eq(callSessionsTable.userId, userId))).limit(1);

  if (sessions.length === 0) {
    res.status(404).json({ error: "Call session not found" });
    return;
  }

  const s = sessions[0]!;
  const mission = await db.select().from(missionsTable).where(eq(missionsTable.id, s.missionId)).limit(1);
  const transcripts = await db.select().from(callTranscriptsTable)
    .where(eq(callTranscriptsTable.callId, callId))
    .orderBy(callTranscriptsTable.timestamp);

  const missionTitle = mission[0]?.title || "Unknown Mission";
  const score = s.score || 0;
  const xpEarned = s.xpEarned || 0;
  const durationSeconds = s.durationSeconds || 0;

  res.json({
    callId: s.id,
    missionTitle,
    score,
    xpEarned,
    durationSeconds,
    transcript: transcripts.map(t => ({
      role: t.role,
      content: t.content,
      timestamp: t.timestamp,
    })),
    feedback: s.feedback || "Call completed. Keep practicing to improve your fluency!",
    vocabularyUsed: [],
    completedAt: s.endedAt?.toISOString() || new Date().toISOString(),
  });
});

router.post("/vapi/webhook", async (req, res) => {
  const event = req.body;
  logger.info({ event: event?.type }, "Vapi webhook received");

  const vapiCallId = event?.call?.id;
  if (!vapiCallId) {
    res.json({ received: true });
    return;
  }

  const sessions = await db.select().from(callSessionsTable)
    .where(eq(callSessionsTable.vapiCallId, vapiCallId)).limit(1);

  if (sessions.length === 0) {
    res.json({ received: true });
    return;
  }

  const session = sessions[0]!;

  if (event.type === "call-started") {
    await db.update(callSessionsTable)
      .set({ status: "active", startedAt: new Date() })
      .where(eq(callSessionsTable.id, session.id));
  } else if (event.type === "call-ended") {
    const duration = event?.call?.duration || 0;
    const score = Math.floor(Math.random() * 30) + 60;
    const xpEarned = Math.floor((score / 100) * 50) + 10;

    await db.update(callSessionsTable)
      .set({
        status: "completed",
        endedAt: new Date(),
        durationSeconds: Math.floor(duration),
        score,
        xpEarned,
        feedback: event?.analysis?.summary || "Great effort! Keep practicing.",
      })
      .where(eq(callSessionsTable.id, session.id));

    if (event?.transcript) {
      for (const line of event.transcript) {
        await db.insert(callTranscriptsTable).values({
          id: randomUUID(),
          callId: session.id,
          role: line.role === "assistant" ? "ai" : "user",
          content: line.content || line.text || "",
          timestamp: line.timestamp || 0,
        });
      }
    }

    await db.update(userProgressTable)
      .set({ status: "completed", completedAt: new Date() })
      .where(and(
        eq(userProgressTable.userId, session.userId),
        eq(userProgressTable.missionId, session.missionId)
      ));

    const profile = await db.select().from(profilesTable).where(eq(profilesTable.id, session.userId)).limit(1);
    if (profile.length > 0) {
      const p = profile[0]!;
      await db.update(profilesTable)
        .set({ totalXp: p.totalXp + xpEarned, updatedAt: new Date() })
        .where(eq(profilesTable.id, session.userId));
    }
  }

  res.json({ received: true });
});

export default router;
