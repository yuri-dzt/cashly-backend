import { UpdateRecurringExpenseController } from "../../controllers/recurring-expense/update";
import { PrismaRecurringExpenseRepository } from "../../repositories/prisma/recurring-expense";
import { UpdateRecurringExpenseUseCase } from "../../../app/use-cases/recurring-expense/update";

export const UpdateRecurringExpenseControllerFactory = () => {
  const recurringExpenseRepo = new PrismaRecurringExpenseRepository();
  const useCase = new UpdateRecurringExpenseUseCase(
    recurringExpenseRepo,
  );
  return new UpdateRecurringExpenseController(useCase);
};
