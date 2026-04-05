import { server } from "./app";
import { logger } from "./logger";
import { scheduleOverdueExpensesJob } from "./cron/update-overdue-expenses";
import { scheduleGenerateRecurringExpensesJob } from "./cron/generate-recurring-expenses";
import { seedPagesAndPermissions } from "./seed/seed-pages-permissions";

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  logger.info(`🆙 Server up at: ${PORT}`);
  scheduleOverdueExpensesJob();
  scheduleGenerateRecurringExpensesJob();
  seedPagesAndPermissions();
});
