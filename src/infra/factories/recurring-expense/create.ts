import { CreateRecurringExpenseController } from "../../controllers/recurring-expense/create";
import { PrismaRecurringExpenseRepository } from "../../repositories/prisma/recurring-expense";
import { CreateRecurringExpenseUseCase } from "../../../app/use-cases/recurring-expense/create";

export const CreateRecurringExpenseControllerFactory = () => {
  const recurringExpenseRepo = new PrismaRecurringExpenseRepository();
  const useCase = new CreateRecurringExpenseUseCase(
    recurringExpenseRepo,
  );
  return new CreateRecurringExpenseController(useCase);
};
