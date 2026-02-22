import express from "express";

import authRoutes from "./authRoutes.js";
import resumeRoutes from "./resumeRoutes.js";
import jobRoutes from "./jobRoutes.js";
import recommendationRoutes from "./recommendationRoutes.js";

const router = express.Router();

// 🟣 Health Check Route
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "API is running 🚀"
  });
});

// 🟣 Auth Routes
router.use("/auth", authRoutes);

// 🟣 Resume Routes
router.use("/resumes", resumeRoutes);

// 🟣 Job Management Routes
router.use("/jobs", jobRoutes);

// 🟣 Recommendation Engine Routes
router.use("/recommendations", recommendationRoutes);

export default router;