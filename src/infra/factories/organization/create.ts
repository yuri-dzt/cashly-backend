import { CreateOrganizationController } from "../../controllers/organization/create";
import { PrismaPlanRepository } from "../../repositories/prisma/plan";
import { PrismaOrganizationRepository } from "../../repositories/prisma/organization";
import { CreateOrganizationUseCase } from "../../../app/use-cases/organization/create";

export const CreateOrganizationControllerFactory = () => {
  const planRepo = new PrismaPlanRepository();
  const organizationRepo = new PrismaOrganizationRepository();
  const useCase = new CreateOrganizationUseCase(planRepo, organizationRepo);
  return new CreateOrganizationController(useCase);
};
