import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { PermissionMapper } from "../../../contracts/mappers/permission";
import { IPermissionRepository } from "../../../contracts/repositories/permission";
import { Permission, PermissionsCollection } from "../../../domain/entities/permission/permission";

export class PrismaPermissionRepository implements IPermissionRepository {
  async create(entity: Permission): Promise<void | Error> {
    try {
      await prisma.permission.create({
        data: PermissionMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Permission): Promise<void | Error> {
    try {
      await prisma.permission.update({
        where: { id: entity.id },
        data: PermissionMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.permission.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Permission | undefined> {
    try {
      const result = await prisma.permission.findUnique({
        where: { id }
      });
      return result ? PermissionMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAll(): Promise<PermissionsCollection> {
    try {
      const result = await prisma.permission.findMany()
      return result.map((permission) => PermissionMapper.toDomain({
        ...permission,
        updated_at: permission.updated_at ? permission.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }

  async getAllByPageId(page_id: string): Promise<PermissionsCollection> {
    try {
      const result = await prisma.permission.findMany({
        where: { page_id }
      })
      return result.map((permission) => PermissionMapper.toDomain({
        ...permission,
        updated_at: permission.updated_at ? permission.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
