import { CreateClientController } from "../../controllers/client/create";
import { PrismaClientRepository } from "../../repositories/prisma/client";
import { CreateClientUseCase } from "../../../app/use-cases/client/create";

export const CreateClientControllerFactory = () => {
  const clientRepo = new PrismaClientRepository();
  const useCase = new CreateClientUseCase(
    clientRepo,
  );
  return new CreateClientController(useCase);
};
