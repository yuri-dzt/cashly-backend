import { UpdateExpenseController } from "../../controllers/expense/update";
import { PrismaExpenseRepository } from "../../repositories/prisma/expense";
import { UpdateExpenseUseCase } from "../../../app/use-cases/expense/update";

export const UpdateExpenseControllerFactory = () => {
  const expenseRepo = new PrismaExpenseRepository();
  const useCase = new UpdateExpenseUseCase(
    expenseRepo,
  );
  return new UpdateExpenseController(useCase);
};
