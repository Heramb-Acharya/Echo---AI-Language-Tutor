import { Router } from "express";
import { randomUUID } from "crypto";
import { eq, and } from "drizzle-orm";
import { db, coursesTable, missionsTable, userCoursesTable, userProgressTable, vocabularyTable } from "@workspace/db";
import { requireAuth } from "../lib/auth.js";
import type { Request } from "express";

const router = Router();
type AuthReq = Request & { userId: string };

router.get("/", async (_req, res) => {
  const courses = await db.select().from(coursesTable);
  res.json(courses.map(c => ({
    id: c.id,
    title: c.title,
    description: c.description,
    fromLanguage: c.fromLanguage,
    toLanguage: c.toLanguage,
    totalMissions: c.totalMissions,
    estimatedHours: c.estimatedHours,
    difficulty: c.difficulty,
    coverEmoji: c.coverEmoji,
  })));
});

router.get("/my", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const userCourses = await db.select().from(userCoursesTable)
    .where(eq(userCoursesTable.userId, userId));

  const result = await Promise.all(userCourses.map(async (uc) => {
    const course = await db.select().from(coursesTable).where(eq(coursesTable.id, uc.courseId)).limit(1);
    const completed = await db.select().from(userProgressTable)
      .where(and(eq(userProgressTable.userId, userId), eq(userProgressTable.status, "completed")));
    const missionIds = await db.select({ id: missionsTable.id }).from(missionsTable).where(eq(missionsTable.courseId, uc.courseId));
    const completedMissions = completed.filter(p => missionIds.some(m => m.id === p.missionId)).length;

    const c = course[0]!;
    return {
      id: uc.id,
      courseId: uc.courseId,
      course: {
        id: c.id,
        title: c.title,
        description: c.description,
        fromLanguage: c.fromLanguage,
        toLanguage: c.toLanguage,
        totalMissions: c.totalMissions,
        estimatedHours: c.estimatedHours,
        difficulty: c.difficulty,
        coverEmoji: c.coverEmoji,
      },
      completedMissions,
      totalMissions: c.totalMissions,
      xpEarned: uc.xpEarned,
      lastActivityAt: uc.lastActivityAt?.toISOString() || null,
      enrolledAt: uc.enrolledAt.toISOString(),
    };
  }));

  res.json(result);
});

router.post("/:courseId/enroll", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const { courseId } = req.params;

  const existing = await db.select().from(userCoursesTable)
    .where(and(eq(userCoursesTable.userId, userId), eq(userCoursesTable.courseId, courseId))).limit(1);

  if (existing.length > 0) {
    const course = await db.select().from(coursesTable).where(eq(coursesTable.id, courseId)).limit(1);
    const c = course[0]!;
    const uc = existing[0]!;
    res.json({ id: uc.id, courseId: uc.courseId, course: { id: c.id, title: c.title, description: c.description, fromLanguage: c.fromLanguage, toLanguage: c.toLanguage, totalMissions: c.totalMissions, estimatedHours: c.estimatedHours, difficulty: c.difficulty, coverEmoji: c.coverEmoji }, completedMissions: 0, totalMissions: c.totalMissions, xpEarned: uc.xpEarned, lastActivityAt: null, enrolledAt: uc.enrolledAt.toISOString() });
    return;
  }

  const course = await db.select().from(coursesTable).where(eq(coursesTable.id, courseId)).limit(1);
  if (course.length === 0) {
    res.status(404).json({ error: "Course not found" });
    return;
  }

  const id = randomUUID();
  await db.insert(userCoursesTable).values({ id, userId, courseId, xpEarned: 0 });

  const missions = await db.select().from(missionsTable).where(eq(missionsTable.courseId, courseId));
  for (const mission of missions) {
    await db.insert(userProgressTable).values({
      id: randomUUID(),
      userId,
      missionId: mission.id,
      status: mission.orderIndex === 1 ? "available" : "locked",
    });
  }

  const c = course[0]!;
  res.status(201).json({ id, courseId, course: { id: c.id, title: c.title, description: c.description, fromLanguage: c.fromLanguage, toLanguage: c.toLanguage, totalMissions: c.totalMissions, estimatedHours: c.estimatedHours, difficulty: c.difficulty, coverEmoji: c.coverEmoji }, completedMissions: 0, totalMissions: c.totalMissions, xpEarned: 0, lastActivityAt: null, enrolledAt: new Date().toISOString() });
});

router.get("/:courseId/roadmap", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const { courseId } = req.params;

  const missions = await db.select().from(missionsTable)
    .where(eq(missionsTable.courseId, courseId))
    .orderBy(missionsTable.orderIndex);

  const progresses = await db.select().from(userProgressTable)
    .where(and(eq(userProgressTable.userId, userId)));

  const result = missions.map(m => {
    const prog = progresses.find(p => p.missionId === m.id);
    return {
      id: m.id,
      courseId: m.courseId,
      title: m.title,
      description: m.description,
      scenario: m.scenario,
      orderIndex: m.orderIndex,
      xpReward: m.xpReward,
      durationMinutes: m.durationMinutes,
      status: prog?.status || "locked",
      completedAt: prog?.completedAt?.toISOString() || null,
    };
  });

  res.json(result);
});

export default router;
