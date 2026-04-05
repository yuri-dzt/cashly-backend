import { GetClientsController } from "../../controllers/client/get";
import { PrismaClientRepository } from "../../repositories/prisma/client";
import { GetClientsUseCase } from "../../../app/use-cases/client/get";

export const GetClientsControllerFactory = () => {
  const clientRepo = new PrismaClientRepository();
  const useCase = new GetClientsUseCase(
    clientRepo,
  );
  return new GetClientsController(useCase);
};
