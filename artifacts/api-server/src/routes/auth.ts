import { Router } from "express";
import { randomUUID } from "crypto";
import { signToken } from "../lib/auth.js";
import type { Request } from "express";

const router = Router();
type AuthReq = Request & { userId: string };

const MOCK_PROFILE = {
  id: "mock-user-123",
  email: "test@echo.app",
  displayName: "Test User",
  phoneNumber: "+1234567890",
  avatarUrl: null,
  totalXp: 1500,
  currentStreak: 5,
  knownLanguage: "English",
  targetLanguage: "Hindi",
  createdAt: new Date().toISOString(),
};

router.post("/register", async (req, res) => {
  const { email, displayName } = req.body;
  const token = signToken("mock-user-123");
  res.status(201).json({
    token,
    profile: { ...MOCK_PROFILE, email, displayName },
  });
});

router.post("/login", async (req, res) => {
  const { email } = req.body;
  const token = signToken("mock-user-123");
  res.json({
    token,
    profile: { ...MOCK_PROFILE, email },
  });
});

router.post("/logout", (_req, res) => {
  res.json({ success: true });
});

router.get("/profile", async (req, res) => {
  res.json(MOCK_PROFILE);
});

router.put("/profile", async (req, res) => {
  const updates = req.body;
  res.json({ ...MOCK_PROFILE, ...updates });
});

export default router;
