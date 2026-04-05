import { GetProductsController } from "../../controllers/product/get";
import { PrismaProductRepository } from "../../repositories/prisma/product";
import { GetProductsUseCase } from "../../../app/use-cases/product/get";

export const GetProductsControllerFactory = () => {
  const productRepo = new PrismaProductRepository();
  const useCase = new GetProductsUseCase(
    productRepo,
  );
  return new GetProductsController(useCase);
};
