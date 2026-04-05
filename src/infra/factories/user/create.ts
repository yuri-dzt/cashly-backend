import { BcryptService } from "../../services/hash";
import { PrismaUserRepository } from "../../repositories/prisma/user";
import { PrismaAccountRepository } from "../../repositories/prisma/account";
import { PrismaOrganizationRepository } from "../../repositories/prisma/organization";
import { CreateUserController } from "../../controllers/user/create";
import { CreateUserUseCase } from "../../../app/use-cases/user/create";

export const CreateUserControllerFactory = () => {
  const userRepo = new PrismaUserRepository();
  const accountRepo = new PrismaAccountRepository();
  const organizationRepo = new PrismaOrganizationRepository();
  const hashService = new BcryptService();
  const useCase = new CreateUserUseCase(userRepo, accountRepo, organizationRepo, hashService);
  return new CreateUserController(useCase);
};
