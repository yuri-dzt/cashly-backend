import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { PlanMapper } from "../../../contracts/mappers/plan";
import { IPlanRepository } from "../../../contracts/repositories/plan";
import { Plan, PlansCollection } from "../../../domain/entities/plan/plan";

export class PrismaPlanRepository implements IPlanRepository {
  async create(entity: Plan): Promise<void | Error> {
    try {
      await prisma.plan.create({
        data: PlanMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Plan): Promise<void | Error> {
    try {
      const persistenceEntity = PlanMapper.toPersistence(entity)

      await prisma.plan.update({
        where: { id: entity.id },
        data: persistenceEntity
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.plan.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Plan | undefined> {
    try {
      const result = await prisma.plan.findUnique({
        where: { id }
      });

      return result ? PlanMapper.toDomain({
        ...result,
        max_contacts: result.max_contacts ? result.max_contacts : null,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAll(): Promise<PlansCollection> {
    try {
      const result = await prisma.plan.findMany()

      return result.map((plan) => PlanMapper.toDomain({
        id: plan.id,
        name: plan.name,
        price: plan.price,
        is_active: plan.is_active,
        max_users: plan.max_users,
        max_contacts: plan.max_contacts ? plan.max_contacts : null,
        created_at: plan.created_at,
        updated_at: plan.updated_at ? plan.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
