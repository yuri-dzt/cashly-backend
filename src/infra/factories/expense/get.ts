import { GetExpensesController } from "../../controllers/expense/get";
import { PrismaExpenseRepository } from "../../repositories/prisma/expense";
import { GetExpensesUseCase } from "../../../app/use-cases/expense/get";

export const GetExpensesControllerFactory = () => {
  const expenseRepo = new PrismaExpenseRepository();
  const useCase = new GetExpensesUseCase(
    expenseRepo,
  );
  return new GetExpensesController(useCase);
};
