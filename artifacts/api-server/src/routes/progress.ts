import { Router } from "express";
import { eq, and, gte, desc } from "drizzle-orm";
import { db, profilesTable, callSessionsTable, userProgressTable, userCoursesTable, achievementsTable, userAchievementsTable } from "@workspace/db";
import { requireAuth } from "../lib/auth.js";
import type { Request } from "express";

const router = Router();
type AuthReq = Request & { userId: string };

function getLevel(xp: number): { level: number; nextLevelXp: number } {
  const thresholds = [0, 100, 300, 600, 1000, 1500, 2200, 3000, 4000, 5500, 7500, 10000];
  let level = 1;
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (xp >= thresholds[i]!) {
      level = i + 1;
      break;
    }
  }
  const nextThreshold = thresholds[level] || thresholds[thresholds.length - 1]! * 2;
  return { level, nextLevelXp: nextThreshold };
}

router.get("/dashboard", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;

  const profiles = await db.select().from(profilesTable).where(eq(profilesTable.id, userId)).limit(1);
  if (profiles.length === 0) {
    res.status(404).json({ error: "Profile not found" });
    return;
  }
  const p = profiles[0]!;

  const allSessions = await db.select().from(callSessionsTable).where(eq(callSessionsTable.userId, userId));
  const completedSessions = allSessions.filter(s => s.status === "completed");

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekSessions = completedSessions.filter(s => s.endedAt && s.endedAt >= weekAgo);
  const weeklyXp = weekSessions.reduce((sum, s) => sum + (s.xpEarned || 0), 0);

  const completedMissions = await db.select().from(userProgressTable)
    .where(and(eq(userProgressTable.userId, userId), eq(userProgressTable.status, "completed")));

  const activeCourses = await db.select().from(userCoursesTable).where(eq(userCoursesTable.userId, userId));

  const { level, nextLevelXp } = getLevel(p.totalXp);

  const recentSessions = completedSessions.slice(-5).reverse();
  const recentActivity = recentSessions.map(s => ({
    type: "call_completed",
    description: `Completed a mission call`,
    xp: s.xpEarned || 0,
    timestamp: s.endedAt?.toISOString() || new Date().toISOString(),
  }));

  res.json({
    totalXp: p.totalXp,
    currentStreak: p.currentStreak,
    totalCalls: allSessions.length,
    completedMissions: completedMissions.length,
    activeCourses: activeCourses.length,
    weeklyXp,
    level,
    nextLevelXp,
    recentActivity,
  });
});

router.get("/streak", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const profiles = await db.select().from(profilesTable).where(eq(profilesTable.id, userId)).limit(1);
  if (profiles.length === 0) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const p = profiles[0]!;

  const sessions = await db.select().from(callSessionsTable)
    .where(and(eq(callSessionsTable.userId, userId), eq(callSessionsTable.status, "completed")))
    .orderBy(desc(callSessionsTable.endedAt))
    .limit(30);

  const streakDays: string[] = [];
  const seen = new Set<string>();
  for (const s of sessions) {
    if (s.endedAt) {
      const d = s.endedAt.toISOString().split("T")[0]!;
      if (!seen.has(d)) {
        seen.add(d);
        streakDays.push(d);
      }
    }
  }

  res.json({
    currentStreak: p.currentStreak,
    longestStreak: p.longestStreak,
    lastActivityDate: p.lastActivityDate || null,
    streakDays: streakDays.slice(0, 7),
  });
});

router.get("/achievements", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;

  const allAchievements = await db.select().from(achievementsTable);
  const userAchievements = await db.select().from(userAchievementsTable)
    .where(eq(userAchievementsTable.userId, userId));

  const result = allAchievements.map(a => {
    const unlocked = userAchievements.find(ua => ua.achievementId === a.id);
    return {
      id: a.id,
      title: a.title,
      description: a.description,
      icon: a.icon,
      isUnlocked: !!unlocked,
      unlockedAt: unlocked?.unlockedAt?.toISOString() || null,
    };
  });

  res.json(result);
});

export default router;
