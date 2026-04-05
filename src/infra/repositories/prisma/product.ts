import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { ProductMapper } from "../../../contracts/mappers/product";
import { IProductRepository } from "../../../contracts/repositories/product";
import { Product, ProductsCollection } from "../../../domain/entities/product/product";

export class PrismaProductRepository implements IProductRepository {
  async create(entity: Product): Promise<void | Error> {
    try {
      await prisma.product.create({
        data: ProductMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Product): Promise<void | Error> {
    try {
      await prisma.product.update({
        where: { id: entity.id },
        data: ProductMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.product.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Product | undefined> {
    try {
      const result = await prisma.product.findUnique({
        where: { id }
      });
      return result ? ProductMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByOrganization(organization_id: string): Promise<ProductsCollection> {
    try {
      const result = await prisma.product.findMany({
        where: { organization_id }
      })
      return result.map((product) => ProductMapper.toDomain({
        ...product,
        updated_at: product.updated_at ? product.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
