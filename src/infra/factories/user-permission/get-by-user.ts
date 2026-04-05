import { GetUserPermissionsController } from "../../controllers/user-permission/get-by-user";
import { PrismaUserPermissionRepository } from "../../repositories/prisma/user-permission";
import { PrismaUserRepository } from "../../repositories/prisma/user";
import { GetUserPermissionsUseCase } from "../../../app/use-cases/user-permission/get-by-user";

export const GetUserPermissionsControllerFactory = () => {
  const userPermissionRepo = new PrismaUserPermissionRepository();
  const userRepo = new PrismaUserRepository();
  const useCase = new GetUserPermissionsUseCase(
    userPermissionRepo,
    userRepo,
  );
  return new GetUserPermissionsController(useCase);
};
