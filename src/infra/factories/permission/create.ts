import { CreatePermissionController } from "../../controllers/permission/create";
import { PrismaPermissionRepository } from "../../repositories/prisma/permission";
import { CreatePermissionUseCase } from "../../../app/use-cases/permission/create";

export const CreatePermissionControllerFactory = () => {
  const permissionRepo = new PrismaPermissionRepository();
  const useCase = new CreatePermissionUseCase(
    permissionRepo,
  );
  return new CreatePermissionController(useCase);
};
