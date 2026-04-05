import { CreateExpenseController } from "../../controllers/expense/create";
import { PrismaExpenseRepository } from "../../repositories/prisma/expense";
import { CreateExpenseUseCase } from "../../../app/use-cases/expense/create";

export const CreateExpenseControllerFactory = () => {
  const expenseRepo = new PrismaExpenseRepository();
  const useCase = new CreateExpenseUseCase(
    expenseRepo,
  );
  return new CreateExpenseController(useCase);
};
