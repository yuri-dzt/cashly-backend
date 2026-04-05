import { Expense } from "../../../src/domain/entities/expense/expense";
import { IExpenseRepository } from "../../../src/contracts/repositories/expense";

export class InMemoryExpenseRepository implements IExpenseRepository {
  public expenses: Expense[] = [];

  async create(entity: Expense): Promise<void | Error> {
    this.expenses.push(entity);
  }

  async update(entity: Expense): Promise<void | Error> {
    const index = this.expenses.findIndex(c => c.id === entity.id)
    this.expenses[index] = entity;
  }

  async delete(id: string): Promise<void | Error> {
    this.expenses = this.expenses.filter(c => c.id !== id);
  }

  async findById(id: string): Promise<Expense | undefined> {
    return this.expenses.find(c => c.id === id);
  }

  async getAllByOrganization(organization_id: string): Promise<Expense[]> {
    return this.expenses.filter(c => c.organization_id === organization_id);
  }
}
