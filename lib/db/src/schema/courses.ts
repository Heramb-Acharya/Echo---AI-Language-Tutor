import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const coursesTable = pgTable("courses", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  fromLanguage: text("from_language").notNull(),
  toLanguage: text("to_language").notNull(),
  totalMissions: integer("total_missions").notNull().default(0),
  estimatedHours: integer("estimated_hours").notNull().default(5),
  difficulty: text("difficulty").notNull().default("beginner"),
  coverEmoji: text("cover_emoji").notNull().default("🌐"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const missionsTable = pgTable("missions", {
  id: text("id").primaryKey(),
  courseId: text("course_id").notNull().references(() => coursesTable.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  scenario: text("scenario").notNull(),
  orderIndex: integer("order_index").notNull(),
  xpReward: integer("xp_reward").notNull().default(50),
  durationMinutes: integer("duration_minutes").notNull().default(5),
  behavioralContext: text("behavioral_context").notNull().default(""),
  knowledgeContext: text("knowledge_context").notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const vocabularyTable = pgTable("vocabulary", {
  id: text("id").primaryKey(),
  missionId: text("mission_id").notNull().references(() => missionsTable.id),
  word: text("word").notNull(),
  translation: text("translation").notNull(),
  pronunciation: text("pronunciation").notNull(),
  example: text("example").notNull(),
});

export const userCoursesTable = pgTable("user_courses", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  courseId: text("course_id").notNull().references(() => coursesTable.id),
  xpEarned: integer("xp_earned").notNull().default(0),
  lastActivityAt: timestamp("last_activity_at"),
  enrolledAt: timestamp("enrolled_at").notNull().defaultNow(),
});

export const userProgressTable = pgTable("user_progress", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  missionId: text("mission_id").notNull().references(() => missionsTable.id),
  status: text("status").notNull().default("available"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCourseSchema = createInsertSchema(coursesTable).omit({ createdAt: true });
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Course = typeof coursesTable.$inferSelect;

export const insertMissionSchema = createInsertSchema(missionsTable).omit({ createdAt: true });
export type InsertMission = z.infer<typeof insertMissionSchema>;
export type Mission = typeof missionsTable.$inferSelect;
