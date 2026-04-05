import cron from "node-cron";
import { v4 as uuidv4 } from "uuid";
import { prisma } from "../../shared/prisma/client";
import { logger } from "../logger";

export function scheduleGenerateRecurringExpensesJob() {
  // Runs every day at 1:00 AM (America/Sao_Paulo)
  cron.schedule("0 1 * * *", async () => {
    try {
      const today = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
      const currentDay = today.getDate();
      const now = BigInt(Date.now());

      // For months shorter than 31 days, trigger on the last day for due_days beyond it
      const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

      const activeRecurringExpenses = await prisma.recurringExpense.findMany({
        where: { is_active: true },
      });

      const matching = activeRecurringExpenses.filter(
        (re) => re.due_day === currentDay || (currentDay === lastDayOfMonth && re.due_day > lastDayOfMonth)
      );

      if (matching.length === 0) {
        return;
      }

      // Build due_date as the actual due day at midnight (Sao Paulo time)
      const dueDateBase = new Date(today.getFullYear(), today.getMonth(), currentDay);
      const dueTimestamp = BigInt(dueDateBase.getTime());

      let createdCount = 0;

      const todayStart = new Date(today);
      todayStart.setHours(0, 0, 0, 0);
      const todayEnd = new Date(today);
      todayEnd.setHours(23, 59, 59, 999);

      for (const re of matching) {
        const alreadyCreated = await prisma.expense.findFirst({
          where: {
            recurring_expense_id: re.id,
            created_at: {
              gte: BigInt(todayStart.getTime()),
              lte: BigInt(todayEnd.getTime())
            }
          }
        });

        if (alreadyCreated) continue;

        await prisma.expense.create({
          data: {
            id: uuidv4(),
            organization_id: re.organization_id,
            recurring_expense_id: re.id,
            name: re.name,
            description: re.description,
            value: re.value,
            due_date: dueTimestamp,
            paid_date: null,
            status: "OPEN",
            created_at: now,
            updated_at: null,
          }
        });

        createdCount++;
      }

      logger.info(`Cron: ${createdCount} despesa(s) recorrente(s) gerada(s)`);
    } catch (err) {
      logger.error(`Cron error (recurring expenses): ${(err as Error).message}`);
    }
  }, {
    timezone: "America/Sao_Paulo",
  });

  logger.info("Cron: job de despesas recorrentes agendado (1:00 AM BRT)");
}
