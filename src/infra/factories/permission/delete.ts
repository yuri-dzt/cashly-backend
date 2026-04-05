import { DeletePermissionController } from "../../controllers/permission/delete";
import { PrismaPermissionRepository } from "../../repositories/prisma/permission";
import { DeletePermissionUseCase } from "../../../app/use-cases/permission/delete";

export const DeletePermissionControllerFactory = () => {
  const permissionRepo = new PrismaPermissionRepository();
  const useCase = new DeletePermissionUseCase(
    permissionRepo,
  );
  return new DeletePermissionController(useCase);
};
