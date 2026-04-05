import { GetSalesController } from "../../controllers/sale/get";
import { PrismaSaleRepository } from "../../repositories/prisma/sale";
import { GetSalesUseCase } from "../../../app/use-cases/sale/get";

export const GetSalesControllerFactory = () => {
  const saleRepo = new PrismaSaleRepository();
  const useCase = new GetSalesUseCase(
    saleRepo,
  );
  return new GetSalesController(useCase);
};
