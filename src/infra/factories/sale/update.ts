import { UpdateSaleController } from "../../controllers/sale/update";
import { PrismaSaleRepository } from "../../repositories/prisma/sale";
import { UpdateSaleUseCase } from "../../../app/use-cases/sale/update";

export const UpdateSaleControllerFactory = () => {
  const saleRepo = new PrismaSaleRepository();
  const useCase = new UpdateSaleUseCase(
    saleRepo,
  );
  return new UpdateSaleController(useCase);
};
