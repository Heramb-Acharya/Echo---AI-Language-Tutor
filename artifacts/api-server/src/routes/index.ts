import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import coursesRouter from "./courses.js";
import missionsRouter from "./missions.js";
import callsRouter from "./calls.js";
import progressRouter from "./progress.js";
import leaderboardRouter from "./leaderboard.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/courses", coursesRouter);
router.use("/missions", missionsRouter);
router.use("/calls", callsRouter);
router.use("/progress", progressRouter);
router.use("/leaderboard", leaderboardRouter);

export default router;
