import { IRecurringExpense } from "../../../../domain/entities/recurring-expense/recurring-expense"

export type CreateRecurringExpenseUseCaseInput = Pick<IRecurringExpense, 'organization_id' | 'name' | 'value' | 'due_day'> & {
  description?: string
}
