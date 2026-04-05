import { IRepository } from "."
import { Expense, ExpensesCollection } from "../../domain/entities/expense/expense"

export interface IExpenseRepository extends IRepository<Expense> {
  getAllByOrganization: (organization_id: string) => Promise<ExpensesCollection>
}
