import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import xss from "xss-clean";
import hpp from "hpp";

import routes from "./routes/index.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

/* =============================
   Security & Performance Setup
============================= */

// Trust proxy (important if deploying on Render / Railway / etc.)
app.set("trust proxy", 1);

// CORS Configuration
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.options("*", cors());
app.use(helmet());
app.use(compression());

// Logging (only in development)
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Cookies
app.use(cookieParser());

// Prevent common attacks
app.use(xss());
app.use(hpp());

// Rate limiting (API only)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later.",
});

app.use("/api", apiLimiter);

/* =============================
   Routes
============================= */

// Health check route
app.get("/health", (req, res) => {
  res.json({ success: true, message: "Server is healthy 🚀" });
});

// Versioned API
app.use("/api", routes);

/* =============================
   Global Error Handler
============================= */

app.use(errorHandler);

export default app;