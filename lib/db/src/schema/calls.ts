import { pgTable, text, integer, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { missionsTable } from "./courses";

export const callSessionsTable = pgTable("call_sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  missionId: text("mission_id").notNull().references(() => missionsTable.id),
  vapiCallId: text("vapi_call_id"),
  status: text("status").notNull().default("initiating"),
  startedAt: timestamp("started_at"),
  endedAt: timestamp("ended_at"),
  durationSeconds: integer("duration_seconds"),
  xpEarned: integer("xp_earned"),
  score: real("score"),
  feedback: text("feedback"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const callTranscriptsTable = pgTable("call_transcripts", {
  id: text("id").primaryKey(),
  callId: text("call_id").notNull().references(() => callSessionsTable.id),
  role: text("role").notNull(),
  content: text("content").notNull(),
  timestamp: real("timestamp").notNull(),
});

export const achievementsTable = pgTable("achievements", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  condition: text("condition").notNull(),
});

export const userAchievementsTable = pgTable("user_achievements", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  achievementId: text("achievement_id").notNull().references(() => achievementsTable.id),
  unlockedAt: timestamp("unlocked_at").notNull().defaultNow(),
});

export const insertCallSessionSchema = createInsertSchema(callSessionsTable).omit({ createdAt: true });
export type InsertCallSession = z.infer<typeof insertCallSessionSchema>;
export type CallSession = typeof callSessionsTable.$inferSelect;
