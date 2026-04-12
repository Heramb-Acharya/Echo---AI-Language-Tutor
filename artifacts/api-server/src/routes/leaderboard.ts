import { Router } from "express";
import { desc } from "drizzle-orm";
import { db, profilesTable } from "@workspace/db";
import { requireAuth } from "../lib/auth.js";
import type { Request } from "express";

const router = Router();
type AuthReq = Request & { userId: string };

router.get("/", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;

  const profiles = await db.select().from(profilesTable)
    .orderBy(desc(profilesTable.totalXp))
    .limit(50);

  const result = profiles.map((p, index) => ({
    rank: index + 1,
    userId: p.id,
    displayName: p.displayName,
    avatarUrl: p.avatarUrl,
    totalXp: p.totalXp,
    currentStreak: p.currentStreak,
    completedMissions: 0,
    isCurrentUser: p.id === userId,
  }));

  res.json(result);
});

export default router;
