import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { SaleMapper } from "../../../contracts/mappers/sale";
import { ISaleRepository } from "../../../contracts/repositories/sale";
import { Sale, SalesCollection } from "../../../domain/entities/sale/sale";

export class PrismaSaleRepository implements ISaleRepository {
  async create(entity: Sale): Promise<void | Error> {
    try {
      await prisma.sale.create({
        data: SaleMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Sale): Promise<void | Error> {
    try {
      await prisma.sale.update({
        where: { id: entity.id },
        data: SaleMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.sale.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Sale | undefined> {
    try {
      const result = await prisma.sale.findUnique({
        where: { id }
      });
      return result ? SaleMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByOrganization(organization_id: string): Promise<SalesCollection> {
    try {
      const result = await prisma.sale.findMany({
        where: { organization_id }
      })
      return result.map((sale) => SaleMapper.toDomain({
        ...sale,
        updated_at: sale.updated_at ? sale.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
