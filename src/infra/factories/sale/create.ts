import { CreateSaleController } from "../../controllers/sale/create";
import { PrismaSaleRepository } from "../../repositories/prisma/sale";
import { PrismaClientRepository } from "../../repositories/prisma/client";
import { PrismaRevenueRepository } from "../../repositories/prisma/revenue";
import { CreateSaleUseCase } from "../../../app/use-cases/sale/create";

export const CreateSaleControllerFactory = () => {
  const saleRepo = new PrismaSaleRepository();
  const clientRepo = new PrismaClientRepository();
  const revenueRepo = new PrismaRevenueRepository();
  const useCase = new CreateSaleUseCase(saleRepo, clientRepo, revenueRepo);
  return new CreateSaleController(useCase);
};
