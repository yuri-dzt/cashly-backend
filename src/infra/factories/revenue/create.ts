import { CreateRevenueController } from "../../controllers/revenue/create";
import { PrismaRevenueRepository } from "../../repositories/prisma/revenue";
import { PrismaSaleRepository } from "../../repositories/prisma/sale";
import { CreateRevenueUseCase } from "../../../app/use-cases/revenue/create";

export const CreateRevenueControllerFactory = () => {
  const revenueRepo = new PrismaRevenueRepository();
  const saleRepo = new PrismaSaleRepository();
  const useCase = new CreateRevenueUseCase(revenueRepo, saleRepo);
  return new CreateRevenueController(useCase);
};
