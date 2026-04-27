import { Router } from "express";
import { eq } from "drizzle-orm";
import { requireAuth } from "../lib/auth.js";
import { db, missionsTable, vocabularyTable } from "@workspace/db";

const router = Router();

// ─────────────────────────────────────────────────────────────────
// GET /missions/:missionId
// Full mission detail including vocabulary.
// Works for ALL language courses (Hindi, Tamil, Marathi, etc.)
// ─────────────────────────────────────────────────────────────────
router.get("/:missionId", requireAuth, async (req, res) => {
  const missionId = String(req.params.missionId);

  const missions = await db
    .select()
    .from(missionsTable)
    .where(eq(missionsTable.id, String(missionId)))
    .limit(1);

  if (missions.length === 0) {
    res.status(404).json({ error: "Mission not found" });
    return;
  }
  const m = missions[0]!;

  const vocab = await db
    .select()
    .from(vocabularyTable)
    .where(eq(vocabularyTable.missionId, String(missionId)));

  res.json({
    id: m.id,
    courseId: m.courseId,
    title: m.title,
    description: m.description,
    scenario: m.scenario,
    orderIndex: m.orderIndex,
    xpReward: m.xpReward,
    durationMinutes: m.durationMinutes,
    behavioralContext: m.behavioralContext,
    knowledgeContext: m.knowledgeContext,
    vocabulary: vocab.map((v) => ({
      word: v.word,
      translation: v.translation,
      pronunciation: v.pronunciation,
      example: v.example,
    })),
  });
});

export default router;
