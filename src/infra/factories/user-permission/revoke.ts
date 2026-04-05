import { RevokeUserPermissionController } from "../../controllers/user-permission/revoke";
import { PrismaUserPermissionRepository } from "../../repositories/prisma/user-permission";
import { PrismaUserRepository } from "../../repositories/prisma/user";
import { RevokeUserPermissionUseCase } from "../../../app/use-cases/user-permission/revoke";

export const RevokeUserPermissionControllerFactory = () => {
  const userPermissionRepo = new PrismaUserPermissionRepository();
  const userRepo = new PrismaUserRepository();
  const useCase = new RevokeUserPermissionUseCase(
    userPermissionRepo,
    userRepo,
  );
  return new RevokeUserPermissionController(useCase);
};
