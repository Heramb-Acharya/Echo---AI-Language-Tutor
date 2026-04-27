/**
 * Database Seed Script
 * 
 * Populates courses, missions, vocabulary, and achievements.
 * Run: pnpm --filter @workspace/scripts run seed
 * 
 * Requires DATABASE_URL environment variable.
 */

import dotenv from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../../.env") });

import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { db, pool } from "@workspace/db";
import {
  coursesTable,
  missionsTable,
  vocabularyTable,
  achievementsTable,
} from "@workspace/db/schema";

// Import course data
import { englishToHindiCourse, englishToHindiMissions, englishToHindiVocabulary } from "./data/english-hindi.js";
import { hindiToEnglishCourse, hindiToEnglishMissions, hindiToEnglishVocabulary } from "./data/hindi-english.js";
import { englishToTamilCourse, englishToTamilMissions, englishToTamilVocabulary } from "./data/english-tamil.js";
import { englishToMarathiCourse, englishToMarathiMissions, englishToMarathiVocabulary } from "./data/english-marathi.js";

const allCourses = [
  englishToHindiCourse,
  hindiToEnglishCourse,
  englishToTamilCourse,
  englishToMarathiCourse,
];

const allMissions = [
  ...englishToHindiMissions,
  ...hindiToEnglishMissions,
  ...englishToTamilMissions,
  ...englishToMarathiMissions,
];

const allVocabulary = [
  ...englishToHindiVocabulary,
  ...hindiToEnglishVocabulary,
  ...englishToTamilVocabulary,
  ...englishToMarathiVocabulary,
];

const achievements = [
  { id: "ach-first-call", title: "First Call", description: "Complete your first voice call", icon: "📞", condition: "calls_completed >= 1" },
  { id: "ach-streak-3", title: "On Fire", description: "Maintain a 3-day streak", icon: "🔥", condition: "streak >= 3" },
  { id: "ach-streak-7", title: "Week Warrior", description: "Maintain a 7-day streak", icon: "⚔️", condition: "streak >= 7" },
  { id: "ach-streak-30", title: "Unstoppable", description: "Maintain a 30-day streak", icon: "💪", condition: "streak >= 30" },
  { id: "ach-xp-100", title: "Rising Star", description: "Earn 100 XP", icon: "⭐", condition: "xp >= 100" },
  { id: "ach-xp-500", title: "Going Strong", description: "Earn 500 XP", icon: "🌟", condition: "xp >= 500" },
  { id: "ach-xp-1000", title: "Thousand Club", description: "Earn 1,000 XP", icon: "💎", condition: "xp >= 1000" },
  { id: "ach-missions-5", title: "Explorer", description: "Complete 5 missions", icon: "🗺️", condition: "missions_completed >= 5" },
  { id: "ach-missions-10", title: "Adventurer", description: "Complete 10 missions", icon: "🏔️", condition: "missions_completed >= 10" },
  { id: "ach-missions-20", title: "Master Speaker", description: "Complete 20 missions", icon: "👑", condition: "missions_completed >= 20" },
  { id: "ach-perfect-score", title: "Perfectionist", description: "Score 95+ on a mission", icon: "🎯", condition: "max_score >= 95" },
  { id: "ach-two-courses", title: "Polyglot Path", description: "Enroll in 2 different courses", icon: "🌍", condition: "courses_enrolled >= 2" },
];

async function seed() {
  console.log("🌱 Starting database seed...\n");

  // --- Courses ---
  console.log("📚 Seeding courses...");
  for (const course of allCourses) {
    const existing = await db.select().from(coursesTable).where(eq(coursesTable.id, course.id)).limit(1);
    if (existing.length > 0) {
      console.log(`   ⏭️  Course "${course.title}" already exists, skipping.`);
      continue;
    }
    await db.insert(coursesTable).values(course);
    console.log(`   ✅ Course "${course.title}" (${course.fromLanguage} → ${course.toLanguage}) — ${course.totalMissions} missions`);
  }

  // --- Missions ---
  console.log("\n🎯 Seeding missions...");
  for (const mission of allMissions) {
    const existing = await db.select().from(missionsTable).where(eq(missionsTable.id, mission.id)).limit(1);
    if (existing.length > 0) {
      console.log(`   ⏭️  Mission "${mission.title}" already exists, skipping.`);
      continue;
    }
    await db.insert(missionsTable).values(mission);
    console.log(`   ✅ Mission ${mission.orderIndex}: "${mission.title}"`);
  }

  // --- Vocabulary ---
  console.log("\n📖 Seeding vocabulary...");
  let vocabCount = 0;
  for (const vocab of allVocabulary) {
    // Check if this exact word for this mission already exists
    const existing = await db.select().from(vocabularyTable)
      .where(eq(vocabularyTable.missionId, vocab.missionId))
      .limit(100);
    const alreadyExists = existing.some(v => v.word === vocab.word);
    if (alreadyExists) continue;

    await db.insert(vocabularyTable).values({
      id: randomUUID(),
      ...vocab,
    });
    vocabCount++;
  }
  console.log(`   ✅ Added ${vocabCount} vocabulary items`);

  // --- Achievements ---
  console.log("\n🏆 Seeding achievements...");
  for (const ach of achievements) {
    const existing = await db.select().from(achievementsTable).where(eq(achievementsTable.id, ach.id)).limit(1);
    if (existing.length > 0) {
      console.log(`   ⏭️  Achievement "${ach.title}" already exists, skipping.`);
      continue;
    }
    await db.insert(achievementsTable).values(ach);
    console.log(`   ✅ Achievement: ${ach.icon} ${ach.title}`);
  }

  console.log("\n✨ Seed complete!\n");
  console.log("Summary:");
  console.log(`   Courses:      ${allCourses.length} (${allCourses.filter(c => c.totalMissions > 0).length} with content)`);
  console.log(`   Missions:     ${allMissions.length}`);
  console.log(`   Vocabulary:   ${allVocabulary.length} items`);
  console.log(`   Achievements: ${achievements.length}`);
  console.log("");

  await pool.end();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
