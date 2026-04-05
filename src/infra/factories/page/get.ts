import { GetPagesController } from "../../controllers/page/get";
import { PrismaPageRepository } from "../../repositories/prisma/page";
import { GetPagesUseCase } from "../../../app/use-cases/page/get";

export const GetPagesControllerFactory = () => {
  const pageRepo = new PrismaPageRepository();
  const useCase = new GetPagesUseCase(
    pageRepo,
  );
  return new GetPagesController(useCase);
};
