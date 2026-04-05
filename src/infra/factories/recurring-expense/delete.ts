import { DeleteRecurringExpenseController } from "../../controllers/recurring-expense/delete";
import { PrismaRecurringExpenseRepository } from "../../repositories/prisma/recurring-expense";
import { DeleteRecurringExpenseUseCase } from "../../../app/use-cases/recurring-expense/delete";

export const DeleteRecurringExpenseControllerFactory = () => {
  const recurringExpenseRepo = new PrismaRecurringExpenseRepository();
  const useCase = new DeleteRecurringExpenseUseCase(
    recurringExpenseRepo,
  );
  return new DeleteRecurringExpenseController(useCase);
};
