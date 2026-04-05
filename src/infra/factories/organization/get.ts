import { GetOrganizationsController } from "../../controllers/organization/get";
import { PrismaOrganizationRepository } from "../../repositories/prisma/organization";
import { GetOrganizationsUseCase } from "../../../app/use-cases/organization/get";

export const GetOrganizationsControllerFactory = () => {
  const organizationRepo = new PrismaOrganizationRepository();
  const useCase = new GetOrganizationsUseCase(
    organizationRepo,
  );
  return new GetOrganizationsController(useCase);
};
