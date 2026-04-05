import { DeletePageController } from "../../controllers/page/delete";
import { PrismaPageRepository } from "../../repositories/prisma/page";
import { DeletePageUseCase } from "../../../app/use-cases/page/delete";

export const DeletePageControllerFactory = () => {
  const pageRepo = new PrismaPageRepository();
  const useCase = new DeletePageUseCase(
    pageRepo,
  );
  return new DeletePageController(useCase);
};
