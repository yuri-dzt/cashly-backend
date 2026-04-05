import { DeleteOrganizationController } from "../../controllers/organization/delete";
import { PrismaOrganizationRepository } from "../../repositories/prisma/organization";
import { DeleteOrganizationUseCase } from "../../../app/use-cases/organization/delete";

export const DeleteOrganizationControllerFactory = () => {
  const organizationRepo = new PrismaOrganizationRepository();
  const useCase = new DeleteOrganizationUseCase(
    organizationRepo,
  );
  return new DeleteOrganizationController(useCase);
};
