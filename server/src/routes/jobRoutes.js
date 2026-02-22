import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  searchJobs
} from "../controllers/jobController.js";

const router = express.Router();

// 🟣 Create Job
router.post("/", authMiddleware, createJob);

// 🟣 Get All Jobs
router.get("/", getAllJobs);

// 🟣 Search Jobs
router.get("/search", searchJobs);

// 🟣 Get Single Job
router.get("/:id", getJobById);

// 🟣 Update Job
router.put("/:id", authMiddleware, updateJob);

// 🟣 Delete Job
router.delete("/:id", authMiddleware, deleteJob);

export default router;