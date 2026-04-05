import { CreateProductController } from "../../controllers/product/create";
import { PrismaProductRepository } from "../../repositories/prisma/product";
import { CreateProductUseCase } from "../../../app/use-cases/product/create";

export const CreateProductControllerFactory = () => {
  const productRepo = new PrismaProductRepository();
  const useCase = new CreateProductUseCase(
    productRepo,
  );
  return new CreateProductController(useCase);
};
