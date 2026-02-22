import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  refreshToken
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// 🟣 Register
router.post("/register", registerUser);

// 🟣 Login
router.post("/login", loginUser);

// 🟣 Get Logged In User Profile
router.get("/profile", authMiddleware, getProfile);

// 🟣 Refresh Token (Optional but professional)
router.post("/refresh", refreshToken);

export default router;