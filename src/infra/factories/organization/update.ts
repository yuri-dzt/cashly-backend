import { UpdateOrganizationController } from "../../controllers/organization/update";
import { PrismaOrganizationRepository } from "../../repositories/prisma/organization";
import { UpdateOrganizationUseCase } from "../../../app/use-cases/organization/update";

export const UpdateOrganizationControllerFactory = () => {
  const organizationRepo = new PrismaOrganizationRepository();
  const useCase = new UpdateOrganizationUseCase(
    organizationRepo,
  );
  return new UpdateOrganizationController(useCase);
};
