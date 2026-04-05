import { IExpense } from "../../../../domain/entities/expense/expense"

export type CreateExpenseUseCaseInput = Pick<IExpense, 'organization_id' | 'name' | 'value' | 'due_date'> & {
  description?: string
}
