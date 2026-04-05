import { IRepository } from "."
import { RecurringExpense, RecurringExpensesCollection } from "../../domain/entities/recurring-expense/recurring-expense"

export interface IRecurringExpenseRepository extends IRepository<RecurringExpense> {
  getAllByOrganization: (organization_id: string) => Promise<RecurringExpensesCollection>
  getAllActive: () => Promise<RecurringExpensesCollection>
}
