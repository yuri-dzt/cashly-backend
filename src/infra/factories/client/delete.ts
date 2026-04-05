import { DeleteClientController } from "../../controllers/client/delete";
import { PrismaClientRepository } from "../../repositories/prisma/client";
import { DeleteClientUseCase } from "../../../app/use-cases/client/delete";

export const DeleteClientControllerFactory = () => {
  const clientRepo = new PrismaClientRepository();
  const useCase = new DeleteClientUseCase(
    clientRepo,
  );
  return new DeleteClientController(useCase);
};
