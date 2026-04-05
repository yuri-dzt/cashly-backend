import { CreatePageController } from "../../controllers/page/create";
import { PrismaPageRepository } from "../../repositories/prisma/page";
import { CreatePageUseCase } from "../../../app/use-cases/page/create";

export const CreatePageControllerFactory = () => {
  const pageRepo = new PrismaPageRepository();
  const useCase = new CreatePageUseCase(
    pageRepo,
  );
  return new CreatePageController(useCase);
};
