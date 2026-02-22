import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getJobRecommendations,
  getSkillGap,
  getLearningPath
} from "../controllers/recommendationController.js";

const router = express.Router();

// 🟣 Get Top Job Recommendations for Logged-in User
router.get("/jobs", authMiddleware, getJobRecommendations);

// 🟣 Get Skill Gap for Specific Job
router.get("/skill-gap/:jobId", authMiddleware, getSkillGap);

// 🟣 Get Learning Path for Specific Job
router.get("/learning-path/:jobId", authMiddleware, getLearningPath);

export default router;