import { UpdateProductController } from "../../controllers/product/update";
import { PrismaProductRepository } from "../../repositories/prisma/product";
import { UpdateProductUseCase } from "../../../app/use-cases/product/update";

export const UpdateProductControllerFactory = () => {
  const productRepo = new PrismaProductRepository();
  const useCase = new UpdateProductUseCase(
    productRepo,
  );
  return new UpdateProductController(useCase);
};
