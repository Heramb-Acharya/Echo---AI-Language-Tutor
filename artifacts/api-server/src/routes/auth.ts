import { Router } from "express";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { db, profilesTable } from "@workspace/db";
import { hashPassword, comparePassword, signToken, requireAuth } from "../lib/auth.js";
import type { Request } from "express";

const router = Router();

type AuthReq = Request & { userId: string };

router.post("/register", async (req, res) => {
  const { email, password, displayName, phoneNumber, knownLanguage, targetLanguage } = req.body;
  if (!email || !password || !displayName || !knownLanguage || !targetLanguage) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const existing = await db.select().from(profilesTable).where(eq(profilesTable.email, email)).limit(1);
  if (existing.length > 0) {
    res.status(400).json({ error: "Email already registered" });
    return;
  }

  const passwordHash = await hashPassword(password);
  const id = randomUUID();

  await db.insert(profilesTable).values({
    id,
    email,
    passwordHash,
    displayName,
    phoneNumber: phoneNumber || null,
    knownLanguage,
    targetLanguage,
    totalXp: 0,
    currentStreak: 0,
    longestStreak: 0,
  });

  const profile = await db.select().from(profilesTable).where(eq(profilesTable.id, id)).limit(1);
  const token = signToken(id);

  const p = profile[0]!;
  res.status(201).json({
    token,
    profile: {
      id: p.id,
      email: p.email,
      displayName: p.displayName,
      phoneNumber: p.phoneNumber,
      avatarUrl: p.avatarUrl,
      totalXp: p.totalXp,
      currentStreak: p.currentStreak,
      knownLanguage: p.knownLanguage,
      targetLanguage: p.targetLanguage,
      vapiAssistantId: p.vapiAssistantId,
      createdAt: p.createdAt.toISOString(),
    },
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: "Email and password required" });
    return;
  }

  const profiles = await db.select().from(profilesTable).where(eq(profilesTable.email, email)).limit(1);
  if (profiles.length === 0) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const p = profiles[0]!;
  const valid = await comparePassword(password, p.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const token = signToken(p.id);
  res.json({
    token,
    profile: {
      id: p.id,
      email: p.email,
      displayName: p.displayName,
      phoneNumber: p.phoneNumber,
      avatarUrl: p.avatarUrl,
      totalXp: p.totalXp,
      currentStreak: p.currentStreak,
      knownLanguage: p.knownLanguage,
      targetLanguage: p.targetLanguage,
      vapiAssistantId: p.vapiAssistantId,
      createdAt: p.createdAt.toISOString(),
    },
  });
});

router.post("/logout", (_req, res) => {
  res.json({ success: true });
});

router.get("/profile", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const profiles = await db.select().from(profilesTable).where(eq(profilesTable.id, userId)).limit(1);
  if (profiles.length === 0) {
    res.status(404).json({ error: "Profile not found" });
    return;
  }
  const p = profiles[0]!;
  res.json({
    id: p.id,
    email: p.email,
    displayName: p.displayName,
    phoneNumber: p.phoneNumber,
    avatarUrl: p.avatarUrl,
    totalXp: p.totalXp,
    currentStreak: p.currentStreak,
    knownLanguage: p.knownLanguage,
    targetLanguage: p.targetLanguage,
    vapiAssistantId: p.vapiAssistantId,
    createdAt: p.createdAt.toISOString(),
  });
});

router.put("/profile", requireAuth, async (req, res) => {
  const userId = (req as AuthReq).userId;
  const { displayName, phoneNumber, avatarUrl, knownLanguage, targetLanguage, vapiAssistantId } = req.body;

  await db.update(profilesTable)
    .set({
      ...(displayName && { displayName }),
      ...(phoneNumber !== undefined && { phoneNumber }),
      ...(avatarUrl !== undefined && { avatarUrl }),
      ...(knownLanguage && { knownLanguage }),
      ...(targetLanguage && { targetLanguage }),
      ...(vapiAssistantId !== undefined && { vapiAssistantId }),
      updatedAt: new Date(),
    })
    .where(eq(profilesTable.id, userId));

  const profiles = await db.select().from(profilesTable).where(eq(profilesTable.id, userId)).limit(1);
  const p = profiles[0]!;
  res.json({
    id: p.id,
    email: p.email,
    displayName: p.displayName,
    phoneNumber: p.phoneNumber,
    avatarUrl: p.avatarUrl,
    totalXp: p.totalXp,
    currentStreak: p.currentStreak,
    knownLanguage: p.knownLanguage,
    targetLanguage: p.targetLanguage,
    vapiAssistantId: p.vapiAssistantId,
    createdAt: p.createdAt.toISOString(),
  });
});

export default router;
