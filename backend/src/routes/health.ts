import { Router } from "express";
import { checkDbHealth } from "../services/health.js";

const router = Router();

router.get("/", async (_req, res) => {
  const dbOk = await checkDbHealth();
  res.json({
    status: dbOk ? "ok" : "degraded",
    timestamp: new Date().toISOString(),
  });
});

export default router;
