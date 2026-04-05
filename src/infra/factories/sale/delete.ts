import { DeleteSaleController } from "../../controllers/sale/delete";
import { PrismaSaleRepository } from "../../repositories/prisma/sale";
import { DeleteSaleUseCase } from "../../../app/use-cases/sale/delete";

export const DeleteSaleControllerFactory = () => {
  const saleRepo = new PrismaSaleRepository();
  const useCase = new DeleteSaleUseCase(
    saleRepo,
  );
  return new DeleteSaleController(useCase);
};
