import { UpdateClientController } from "../../controllers/client/update";
import { PrismaClientRepository } from "../../repositories/prisma/client";
import { UpdateClientUseCase } from "../../../app/use-cases/client/update";

export const UpdateClientControllerFactory = () => {
  const clientRepo = new PrismaClientRepository();
  const useCase = new UpdateClientUseCase(
    clientRepo,
  );
  return new UpdateClientController(useCase);
};
