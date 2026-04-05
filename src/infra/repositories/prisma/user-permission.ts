import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { UserPermissionMapper } from "../../../contracts/mappers/user-permission";
import { IUserPermissionRepository } from "../../../contracts/repositories/user-permission";
import { UserPermission, UserPermissionsCollection } from "../../../domain/entities/user-permission/user-permission";

export class PrismaUserPermissionRepository implements IUserPermissionRepository {
  async create(entity: UserPermission): Promise<void | Error> {
    try {
      await prisma.userPermission.create({
        data: UserPermissionMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: UserPermission): Promise<void | Error> {
    try {
      await prisma.userPermission.update({
        where: { id: entity.id },
        data: UserPermissionMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.userPermission.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<UserPermission | undefined> {
    try {
      const result = await prisma.userPermission.findUnique({
        where: { id }
      });
      return result ? UserPermissionMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByUserId(user_id: string): Promise<UserPermissionsCollection> {
    try {
      const result = await prisma.userPermission.findMany({
        where: { user_id }
      })
      return result.map((userPermission) => UserPermissionMapper.toDomain({
        ...userPermission,
        updated_at: userPermission.updated_at ? userPermission.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
