import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { UserMapper } from "../../../contracts/mappers/user";
import { UserRole } from "../../../domain/entities/user/enum";
import { IUserRepository } from "../../../contracts/repositories/user";
import { User, UsersCollection } from "../../../domain/entities/user/user";

export class PrismaUserRepository implements IUserRepository {
  async create(entity: User): Promise<void | Error> {
    try {
      await prisma.user.create({
        data: UserMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: User): Promise<void | Error> {
    try {
      await prisma.user.update({
        where: { id: entity.id },
        data: UserMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.user.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<User | undefined> {
    try {
      const result = await prisma.user.findUnique({
        where: { id }
      });
      return result ? UserMapper.toDomain({
        ...result,
        role: result.role as UserRole,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async findByEmail(email: string): Promise<User | undefined> {
    try {
      const result = await prisma.user.findUnique({
        where: { email }
      });
      return result ? UserMapper.toDomain({
        ...result,
        role: result.role as UserRole,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByOrganization(organization_id: string): Promise<UsersCollection> {
    try {
      const result = await prisma.user.findMany({
        where: { organization_id }
      })
      return result.map((user) => UserMapper.toDomain({
        ...user,
        role: user.role as UserRole,
        updated_at: user.updated_at ? user.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
