import { PrismaUserRepository } from "../../repositories/prisma/user";
import { GetUsersController } from "../../controllers/user/get";
import { GetUsersUseCase } from "../../../app/use-cases/user/get";

export const GetUsersControllerFactory = () => {
  const userRepo = new PrismaUserRepository();
  const useCase = new GetUsersUseCase(userRepo);
  return new GetUsersController(useCase);
};
