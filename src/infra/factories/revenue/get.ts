import { GetRevenuesController } from "../../controllers/revenue/get";
import { PrismaRevenueRepository } from "../../repositories/prisma/revenue";
import { GetRevenuesUseCase } from "../../../app/use-cases/revenue/get";

export const GetRevenuesControllerFactory = () => {
  const revenueRepo = new PrismaRevenueRepository();
  const useCase = new GetRevenuesUseCase(
    revenueRepo,
  );
  return new GetRevenuesController(useCase);
};
