import { Router } from "express";
import { randomUUID } from "crypto";
import { eq, and } from "drizzle-orm";
import { requireAuth } from "../lib/auth.js";
import type { Request } from "express";
import {
  db,
  coursesTable,
  missionsTable,
  userCoursesTable,
  userProgressTable,
} from "@workspace/db";

const router = Router();
type AuthReq = Request & { userId: string };

// ─────────────────────────────────────────────────────────────────
// GET /courses
// All available courses (public).
// ─────────────────────────────────────────────────────────────────
router.get("/", async (_req, res) => {
  const courses = await db.select().from(coursesTable);
  res.json(courses);
});

// ─────────────────────────────────────────────────────────────────
// GET /courses/my
// Courses the authenticated user is enrolled in, with progress.
// ─────────────────────────────────────────────────────────────────
router.get("/my", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;

  const enrollments = await db
    .select()
    .from(userCoursesTable)
    .where(eq(userCoursesTable.userId, userId));

  if (enrollments.length === 0) {
    res.json([]);
    return;
  }

  const courseIds = enrollments.map((e) => e.courseId);

  // Fetch all enrolled courses
  const courses = await db
    .select()
    .from(coursesTable)
    .where(eq(coursesTable.id, courseIds[0]!)); // Drizzle requires individual wheres; loop below

  // For each enrollment, join with the course and compute mission completion
  const result = await Promise.all(
    enrollments.map(async (enrollment) => {
      const courseRows = await db
        .select()
        .from(coursesTable)
        .where(eq(coursesTable.id, enrollment.courseId))
        .limit(1);
      const course = courseRows[0];
      if (!course) return null;

      // Count completed missions for this user in this course
      const missions = await db
        .select()
        .from(missionsTable)
        .where(eq(missionsTable.courseId, String(enrollment.courseId)));

      const missionIds = missions.map((m) => m.id);
      let completedMissions = 0;
      for (const mid of missionIds) {
        const prog = await db
          .select()
          .from(userProgressTable)
          .where(
            and(
              eq(userProgressTable.userId, userId),
              eq(userProgressTable.missionId, mid),
              eq(userProgressTable.status, "completed")
            )
          )
          .limit(1);
        if (prog.length > 0) completedMissions++;
      }

      return {
        id: enrollment.id,
        courseId: course.id,
        course,
        completedMissions,
        totalMissions: course.totalMissions,
        xpEarned: enrollment.xpEarned,
        lastActivityAt: enrollment.lastActivityAt?.toISOString() ?? null,
        enrolledAt: enrollment.enrolledAt?.toISOString() ?? null,
      };
    })
  );

  res.json(result.filter(Boolean));
});

// ─────────────────────────────────────────────────────────────────
// POST /courses/:courseId/enroll
// Enroll the user in a course. Idempotent.
// Also creates user_progress rows for all missions (status: available).
// ─────────────────────────────────────────────────────────────────
router.post("/:courseId/enroll", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const courseId = String(req.params.courseId);

  const courseRows = await db
    .select()
    .from(coursesTable)
    .where(eq(coursesTable.id, courseId))
    .limit(1);

  if (courseRows.length === 0) {
    res.status(404).json({ error: "Course not found" });
    return;
  }
  const course = courseRows[0]!;

  // Check if already enrolled
  const existing = await db
    .select()
    .from(userCoursesTable)
    .where(
      and(
        eq(userCoursesTable.userId, String(userId)),
        eq(userCoursesTable.courseId, String(courseId))
      )
    )
    .limit(1);

  if (existing.length > 0) {
    res.status(200).json({
      id: existing[0]!.id,
      courseId,
      course,
      completedMissions: 0,
      totalMissions: course.totalMissions,
      xpEarned: existing[0]!.xpEarned,
      lastActivityAt: existing[0]!.lastActivityAt?.toISOString() ?? null,
      enrolledAt: existing[0]!.enrolledAt?.toISOString() ?? null,
      alreadyEnrolled: true,
    });
    return;
  }

  // Create enrollment
  const enrollmentId = randomUUID();
  await db.insert(userCoursesTable).values({
    id: enrollmentId,
    userId: String(userId),
    courseId: String(courseId),
  });

  // Seed user_progress rows for all missions (status: available)
  const missions = await db
    .select()
    .from(missionsTable)
    .where(eq(missionsTable.courseId, String(courseId)));

  for (const mission of missions) {
    await db.insert(userProgressTable).values({
      id: randomUUID(),
      userId,
      missionId: mission.id,
      status: "available",
    });
  }

  res.status(201).json({
    id: enrollmentId,
    courseId,
    course,
    completedMissions: 0,
    totalMissions: course.totalMissions,
    xpEarned: 0,
    lastActivityAt: null,
    enrolledAt: new Date().toISOString(),
  });
});

// ─────────────────────────────────────────────────────────────────
// GET /courses/:courseId/roadmap
// Missions for a course with the user's status on each.
// ─────────────────────────────────────────────────────────────────
router.get("/:courseId/roadmap", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const courseId = String(req.params.courseId);

  const missions = await db
    .select()
    .from(missionsTable)
    .where(eq(missionsTable.courseId, String(courseId)));

  if (missions.length === 0) {
    res.json([]);
    return;
  }

  // Fetch user's progress for these missions
  const progressRows = await db
    .select()
    .from(userProgressTable)
    .where(eq(userProgressTable.userId, userId));

  const progressMap = new Map(progressRows.map((p) => [p.missionId, p]));

  const roadmap = missions
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((m, idx) => {
      const progress = progressMap.get(m.id);
      // Unlock logic: first mission always unlocked; rest unlock after previous is completed
      let status: string;
      if (progress) {
        status = progress.status; // 'available', 'completed'
      } else {
        // No progress row yet (user not enrolled, or seeding missed it)
        status = idx === 0 ? "available" : "locked";
      }

      return {
        id: m.id,
        courseId: m.courseId,
        title: m.title,
        description: m.description,
        scenario: m.scenario,
        orderIndex: m.orderIndex,
        xpReward: m.xpReward,
        durationMinutes: m.durationMinutes,
        status,
        completedAt: progress?.completedAt?.toISOString() ?? null,
      };
    });

  res.json(roadmap);
});

export default router;
