import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import {
  uploadResume,
  getMyResume
} from "../controllers/resumeController.js";

const router = express.Router();

// 🟣 Upload Resume (PDF)
router.post(
  "/upload",
  authMiddleware,
  upload.single("resume"),
  uploadResume
);

// 🟣 Get Current User Resume Info
router.get("/me", authMiddleware, getMyResume);

export default router;