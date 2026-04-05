import { UpdateRevenueController } from "../../controllers/revenue/update";
import { PrismaRevenueRepository } from "../../repositories/prisma/revenue";
import { UpdateRevenueUseCase } from "../../../app/use-cases/revenue/update";

export const UpdateRevenueControllerFactory = () => {
  const revenueRepo = new PrismaRevenueRepository();
  const useCase = new UpdateRevenueUseCase(
    revenueRepo,
  );
  return new UpdateRevenueController(useCase);
};
