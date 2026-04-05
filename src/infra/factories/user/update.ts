import { BcryptService } from "../../services/hash";
import { PrismaUserRepository } from "../../repositories/prisma/user";
import { PrismaAccountRepository } from "../../repositories/prisma/account";
import { UpdateUserController } from "../../controllers/user/update";
import { UpdateUserUseCase } from "../../../app/use-cases/user/update";

export const UpdateUserControllerFactory = () => {
  const userRepo = new PrismaUserRepository();
  const accountRepo = new PrismaAccountRepository();
  const hashService = new BcryptService();
  const useCase = new UpdateUserUseCase(userRepo, accountRepo, hashService);
  return new UpdateUserController(useCase);
};
