import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import connectDb from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

let server;

const startServer = async () => {
  try {
    await connectDb();

    server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err.message);
    process.exit(1);
  }
};

/* =============================
   Graceful Shutdown
============================= */

process.on("unhandledRejection", (err) => {
  console.error("🔥 Unhandled Rejection:", err.message);
  server?.close(() => process.exit(1));
});

process.on("SIGTERM", () => {
  console.log("👋 SIGTERM received. Shutting down gracefully...");
  server?.close(() => {
    console.log("💤 Server closed.");
    process.exit(0);
  });
});

startServer();