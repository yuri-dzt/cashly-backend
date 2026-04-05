import { DeleteRevenueController } from "../../controllers/revenue/delete";
import { PrismaRevenueRepository } from "../../repositories/prisma/revenue";
import { DeleteRevenueUseCase } from "../../../app/use-cases/revenue/delete";

export const DeleteRevenueControllerFactory = () => {
  const revenueRepo = new PrismaRevenueRepository();
  const useCase = new DeleteRevenueUseCase(
    revenueRepo,
  );
  return new DeleteRevenueController(useCase);
};
