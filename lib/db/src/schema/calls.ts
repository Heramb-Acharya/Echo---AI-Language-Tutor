import { pgTable, text, integer, timestamp, real, boolean } from "drizzle-orm/pg-core";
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

// ============================================================
// LONG-TERM MEMORY & ANALYTICS
// ============================================================

export const vocabularyEncountersTable = pgTable("vocabulary_encounters", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  callId: text("call_id").notNull().references(() => callSessionsTable.id),
  wordOrPhrase: text("word_or_phrase").notNull(),
  targetLanguage: text("target_language").notNull(),
  userAttempted: boolean("user_attempted").notNull().default(false),
  wasCorrect: boolean("was_correct"),
  encounteredAt: timestamp("encountered_at").notNull().defaultNow(),
});

export const userWeakSpotsTable = pgTable("user_weak_spots", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  targetLanguage: text("target_language").notNull(),
  wordOrPhrase: text("word_or_phrase").notNull(),
  struggleCount: integer("struggle_count").notNull().default(1),
  lastEncounteredAt: timestamp("last_encountered_at").notNull().defaultNow(),
  lastCallId: text("last_call_id").references(() => callSessionsTable.id),
});

export const confidenceSnapshotsTable = pgTable("confidence_snapshots", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  callId: text("call_id").notNull().references(() => callSessionsTable.id),
  estimatedConfidence: real("estimated_confidence").notNull(),
  languageFallbackCount: integer("language_fallback_count").default(0),
  reteachEventsCount: integer("reteach_events_count").default(0),
  avgResponseLengthWords: real("avg_response_length_words"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const sessionContextSnapshotsTable = pgTable("session_context_snapshots", {
  id: text("id").primaryKey(),
  callId: text("call_id").notNull().references(() => callSessionsTable.id),
  contextJson: text("context_json").notNull(),
  injectedAt: timestamp("injected_at").notNull().defaultNow(),
});
