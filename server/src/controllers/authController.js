import User from "../models/User.js";
import { signAccessToken, signRefreshToken ,verifyToken} from "../utils/jwt.js";

// =============================
// 🟣 REGISTER USER
// =============================
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password });

    const token = signAccessToken({ id: user._id });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    next(err);
  }
};

// =============================
// 🟣 LOGIN USER
// =============================
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = signAccessToken({ id: user._id });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    next(err);
  }
};

// =============================
// 🟣 GET PROFILE
// =============================
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
};

// =============================
// 🟣 REFRESH TOKEN
// =============================
export const refreshToken = async (req, res, next) => {
    try {
      const { refreshToken } = req.body;
  
      if (!refreshToken) {
        return res.status(401).json({ message: "Refresh token required" });
      }
  
      const decoded = verifyToken(refreshToken, "refresh");
  
      const newAccessToken = signAccessToken({ id: decoded.id });
  
      res.json({ token: newAccessToken });
    } catch (err) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }
  };