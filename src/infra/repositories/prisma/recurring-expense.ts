import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { RecurringExpenseMapper } from "../../../contracts/mappers/recurring-expense";
import { IRecurringExpenseRepository } from "../../../contracts/repositories/recurring-expense";
import { RecurringExpense, RecurringExpensesCollection } from "../../../domain/entities/recurring-expense/recurring-expense";

export class PrismaRecurringExpenseRepository implements IRecurringExpenseRepository {
  async create(entity: RecurringExpense): Promise<void | Error> {
    try {
      await prisma.recurringExpense.create({
        data: RecurringExpenseMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: RecurringExpense): Promise<void | Error> {
    try {
      await prisma.recurringExpense.update({
        where: { id: entity.id },
        data: RecurringExpenseMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.recurringExpense.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<RecurringExpense | undefined> {
    try {
      const result = await prisma.recurringExpense.findUnique({
        where: { id }
      });
      return result ? RecurringExpenseMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByOrganization(organization_id: string): Promise<RecurringExpensesCollection> {
    try {
      const result = await prisma.recurringExpense.findMany({
        where: { organization_id }
      })
      return result.map((recurringExpense) => RecurringExpenseMapper.toDomain({
        ...recurringExpense,
        updated_at: recurringExpense.updated_at ? recurringExpense.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }

  async getAllActive(): Promise<RecurringExpensesCollection> {
    try {
      const result = await prisma.recurringExpense.findMany({
        where: { is_active: true }
      })
      return result.map((recurringExpense) => RecurringExpenseMapper.toDomain({
        ...recurringExpense,
        updated_at: recurringExpense.updated_at ? recurringExpense.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
