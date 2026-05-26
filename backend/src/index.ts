import express from "express";
import cors from "cors";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import { connectDatabase } from "./config/db.js";
import { allowedOrigins, env } from "./config/env.js";
import { publicRouter } from "./routes/publicRoutes.js";
import { buildEventRouter } from "./routes/eventRoutes.js";
import { adminRouter } from "./routes/adminRoutes.js";
import { notificationRouter } from "./routes/notificationRoutes.js";
import { attachArticleQueueSocket, startQueueWorkers } from "./jobs/queues.js";
import { ensureAdminSettings } from "./services/articleService.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { logger } from "./services/logger.js";

async function bootstrap() {
  await connectDatabase();
  await ensureAdminSettings();
  // Queue workers are started in-process here for a simple deploy; move them to a dedicated worker service later if needed.
  await startQueueWorkers();

  const app = express();
  const server = http.createServer(app);
  const io = new SocketIOServer(server, {
    cors: {
      origin: allowedOrigins,
      methods: ["GET", "POST", "PATCH"]
    }
  });

  app.use(
    cors({
      origin: allowedOrigins
    })
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(requestLogger);
  attachArticleQueueSocket(io);

  app.get("/health", (_req, res) => {
    res.json({
      ok: true,
      service: "backend",
      timestamp: new Date().toISOString()
    });
  });

  app.use("/api", publicRouter);
  app.use("/api/events", buildEventRouter(io));
  app.use("/api/admin", adminRouter);
  app.use("/api/notifications", notificationRouter);

  io.on("connection", (socket) => {
    socket.emit("connected", { id: socket.id });
  });

  server.listen(env.PORT, () => {
    logger.info("server_started", {
      port: env.PORT,
      allowedOrigins
    });
  });
}

bootstrap().catch((error) => {
  logger.error("bootstrap_failed", {
    error: error instanceof Error ? error.message : String(error)
  });
  process.exit(1);
});
