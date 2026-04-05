import { GetRecurringExpensesController } from "../../controllers/recurring-expense/get";
import { PrismaRecurringExpenseRepository } from "../../repositories/prisma/recurring-expense";
import { GetRecurringExpensesUseCase } from "../../../app/use-cases/recurring-expense/get";

export const GetRecurringExpensesControllerFactory = () => {
  const recurringExpenseRepo = new PrismaRecurringExpenseRepository();
  const useCase = new GetRecurringExpensesUseCase(
    recurringExpenseRepo,
  );
  return new GetRecurringExpensesController(useCase);
};
