import { connectDatabase } from "./config/db.js";
import { ensureAdminSettings } from "./services/articleService.js";
import { startQueueWorkers } from "./jobs/queues.js";
import { logger } from "./services/logger.js";

async function bootstrapWorker() {
  await connectDatabase();
  await ensureAdminSettings();
  await startQueueWorkers();
  logger.info("worker_started");
}

bootstrapWorker().catch((error) => {
  logger.error("worker_bootstrap_failed", {
    error: error instanceof Error ? error.message : String(error)
  });
  process.exit(1);
});
