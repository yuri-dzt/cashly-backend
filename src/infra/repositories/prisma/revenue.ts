import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { RevenueMapper } from "../../../contracts/mappers/revenue";
import { IRevenueRepository } from "../../../contracts/repositories/revenue";
import { Revenue, RevenuesCollection } from "../../../domain/entities/revenue/revenue";

export class PrismaRevenueRepository implements IRevenueRepository {
  async create(entity: Revenue): Promise<void | Error> {
    try {
      await prisma.revenue.create({
        data: RevenueMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Revenue): Promise<void | Error> {
    try {
      await prisma.revenue.update({
        where: { id: entity.id },
        data: RevenueMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.revenue.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Revenue | undefined> {
    try {
      const result = await prisma.revenue.findUnique({
        where: { id }
      });
      return result ? RevenueMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByOrganization(organization_id: string): Promise<RevenuesCollection> {
    try {
      const result = await prisma.revenue.findMany({
        where: { organization_id }
      })
      return result.map((revenue) => RevenueMapper.toDomain({
        ...revenue,
        updated_at: revenue.updated_at ? revenue.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }

  async getAllBySale(sale_id: string): Promise<RevenuesCollection> {
    try {
      const result = await prisma.revenue.findMany({
        where: { sale_id }
      })
      return result.map((revenue) => RevenueMapper.toDomain({
        ...revenue,
        updated_at: revenue.updated_at ? revenue.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
