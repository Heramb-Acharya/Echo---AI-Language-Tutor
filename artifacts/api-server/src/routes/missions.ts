import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, missionsTable, vocabularyTable } from "@workspace/db";
import { requireAuth } from "../lib/auth.js";
import type { Request } from "express";

const router = Router();
type AuthReq = Request & { userId: string };

router.get("/:missionId", requireAuth, async (req, res) => {
  const { missionId } = req.params;

  const missions = await db.select().from(missionsTable).where(eq(missionsTable.id, missionId)).limit(1);
  if (missions.length === 0) {
    res.status(404).json({ error: "Mission not found" });
    return;
  }

  const m = missions[0]!;
  const vocab = await db.select().from(vocabularyTable).where(eq(vocabularyTable.missionId, missionId));

  res.json({
    id: m.id,
    courseId: m.courseId,
    title: m.title,
    description: m.description,
    scenario: m.scenario,
    orderIndex: m.orderIndex,
    xpReward: m.xpReward,
    durationMinutes: m.durationMinutes,
    status: "available",
    vocabulary: vocab.map(v => ({
      word: v.word,
      translation: v.translation,
      pronunciation: v.pronunciation,
      example: v.example,
    })),
    behavioralContext: m.behavioralContext,
    knowledgeContext: m.knowledgeContext,
  });
});

export default router;
