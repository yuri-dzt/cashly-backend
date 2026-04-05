import { IRecurringExpense } from "../../../../domain/entities/recurring-expense/recurring-expense"

export type UpdateRecurringExpenseUseCaseInput = Partial<Pick<IRecurringExpense, 'name' | 'description' | 'value' | 'due_day' | 'is_active'>> & {
  id: string
}
