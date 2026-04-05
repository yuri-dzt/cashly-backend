import { RegisterController } from "../../controllers/auth/register";
import { PrismaPlanRepository } from "../../repositories/prisma/plan";
import { PrismaOrganizationRepository } from "../../repositories/prisma/organization";
import { PrismaUserRepository } from "../../repositories/prisma/user";
import { BcryptService } from "../../services/hash";
import { RegisterUseCase } from "../../../app/use-cases/auth/register";

export const RegisterControllerFactory = () => {
  const planRepo = new PrismaPlanRepository();
  const organizationRepo = new PrismaOrganizationRepository();
  const userRepo = new PrismaUserRepository();
  const hashService = new BcryptService();
  const useCase = new RegisterUseCase(planRepo, organizationRepo, userRepo, hashService);
  return new RegisterController(useCase);
};
