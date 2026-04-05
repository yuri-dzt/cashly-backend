import { GetPermissionsController } from "../../controllers/permission/get";
import { PrismaPermissionRepository } from "../../repositories/prisma/permission";
import { GetPermissionsUseCase } from "../../../app/use-cases/permission/get";

export const GetPermissionsControllerFactory = () => {
  const permissionRepo = new PrismaPermissionRepository();
  const useCase = new GetPermissionsUseCase(
    permissionRepo,
  );
  return new GetPermissionsController(useCase);
};
