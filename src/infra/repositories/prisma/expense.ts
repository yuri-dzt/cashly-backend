import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { ExpenseMapper } from "../../../contracts/mappers/expense";
import { IExpenseRepository } from "../../../contracts/repositories/expense";
import { Expense, ExpensesCollection } from "../../../domain/entities/expense/expense";

export class PrismaExpenseRepository implements IExpenseRepository {
  async create(entity: Expense): Promise<void | Error> {
    try {
      await prisma.expense.create({
        data: ExpenseMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Expense): Promise<void | Error> {
    try {
      await prisma.expense.update({
        where: { id: entity.id },
        data: ExpenseMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.expense.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Expense | undefined> {
    try {
      const result = await prisma.expense.findUnique({
        where: { id }
      });
      return result ? ExpenseMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByOrganization(organization_id: string): Promise<ExpensesCollection> {
    try {
      const result = await prisma.expense.findMany({
        where: { organization_id }
      })
      return result.map((expense) => ExpenseMapper.toDomain({
        ...expense,
        updated_at: expense.updated_at ? expense.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
