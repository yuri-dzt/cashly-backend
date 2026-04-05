import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { OrganizationMapper } from "../../../contracts/mappers/organization";
import { IOrganizationRepository } from "../../../contracts/repositories/organization";
import { Organization, OrganizationsCollection } from "../../../domain/entities/organization/organization";

export class PrismaOrganizationRepository implements IOrganizationRepository {
  async create(entity: Organization): Promise<void | Error> {
    try {
      await prisma.organization.create({
        data: OrganizationMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Organization): Promise<void | Error> {
    try {
      await prisma.organization.update({
        where: { id: entity.id },
        data: OrganizationMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.organization.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Organization | undefined> {
    try {
      const result = await prisma.organization.findUnique({
        where: { id }
      });
      return result ? OrganizationMapper.toDomain({
        ...result,
        plan_expires_at: result.plan_expires_at ? result.plan_expires_at : null,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async findByEmail(email: string): Promise<Organization | undefined> {
    try {
      const result = await prisma.organization.findUnique({
        where: { email }
      });
      return result ? OrganizationMapper.toDomain({
        ...result,
        plan_expires_at: result.plan_expires_at ? result.plan_expires_at : null,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAll(): Promise<OrganizationsCollection> {
    try {
      const result = await prisma.organization.findMany()
      return result.map((org) => OrganizationMapper.toDomain({
        ...org,
        plan_expires_at: org.plan_expires_at ? org.plan_expires_at : null,
        updated_at: org.updated_at ? org.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
