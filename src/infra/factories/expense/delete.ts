import { DeleteExpenseController } from "../../controllers/expense/delete";
import { PrismaExpenseRepository } from "../../repositories/prisma/expense";
import { DeleteExpenseUseCase } from "../../../app/use-cases/expense/delete";

export const DeleteExpenseControllerFactory = () => {
  const expenseRepo = new PrismaExpenseRepository();
  const useCase = new DeleteExpenseUseCase(
    expenseRepo,
  );
  return new DeleteExpenseController(useCase);
};
