import { AssignUserPermissionController } from "../../controllers/user-permission/assign";
import { PrismaUserPermissionRepository } from "../../repositories/prisma/user-permission";
import { PrismaUserRepository } from "../../repositories/prisma/user";
import { AssignUserPermissionUseCase } from "../../../app/use-cases/user-permission/assign";

export const AssignUserPermissionControllerFactory = () => {
  const userPermissionRepo = new PrismaUserPermissionRepository();
  const userRepo = new PrismaUserRepository();
  const useCase = new AssignUserPermissionUseCase(
    userPermissionRepo,
    userRepo,
  );
  return new AssignUserPermissionController(useCase);
};
