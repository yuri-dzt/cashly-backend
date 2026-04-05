import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { PageMapper } from "../../../contracts/mappers/page";
import { IPageRepository } from "../../../contracts/repositories/page";
import { Page, PagesCollection } from "../../../domain/entities/page/page";

export class PrismaPageRepository implements IPageRepository {
  async create(entity: Page): Promise<void | Error> {
    try {
      await prisma.page.create({
        data: PageMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Page): Promise<void | Error> {
    try {
      await prisma.page.update({
        where: { id: entity.id },
        data: PageMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.page.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Page | undefined> {
    try {
      const result = await prisma.page.findUnique({
        where: { id }
      });
      return result ? PageMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAll(): Promise<PagesCollection> {
    try {
      const result = await prisma.page.findMany()
      return result.map((page) => PageMapper.toDomain({
        ...page,
        updated_at: page.updated_at ? page.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
