import cron from "node-cron";
import { prisma } from "../../shared/prisma/client";
import { logger } from "../logger";

export function scheduleOverdueExpensesJob() {
  // Runs every day at midnight
  cron.schedule("0 0 * * *", async () => {
    // Runs at midnight America/Sao_Paulo
    try {
      const now = BigInt(Date.now());

      const result = await prisma.expense.updateMany({
        where: {
          status: "OPEN",
          due_date: { lt: now },
        },
        data: {
          status: "OVERDUE",
          updated_at: now,
        },
      });

      if (result.count > 0) {
        logger.info(`Cron: ${result.count} despesa(s) marcada(s) como OVERDUE`);
      }
    } catch (err) {
      logger.error(`Cron error: ${(err as Error).message}`);
    }
  }, {
    timezone: "America/Sao_Paulo",
  });

  logger.info("Cron: job de despesas vencidas agendado (meia-noite BRT)");
}
