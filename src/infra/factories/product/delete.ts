import { DeleteProductController } from "../../controllers/product/delete";
import { PrismaProductRepository } from "../../repositories/prisma/product";
import { DeleteProductUseCase } from "../../../app/use-cases/product/delete";

export const DeleteProductControllerFactory = () => {
  const productRepo = new PrismaProductRepository();
  const useCase = new DeleteProductUseCase(
    productRepo,
  );
  return new DeleteProductController(useCase);
};
