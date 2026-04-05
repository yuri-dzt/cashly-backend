import { IExpense } from "../../../../domain/entities/expense/expense"

export type UpdateExpenseUseCaseInput = Partial<Pick<IExpense, 'name' | 'description' | 'value' | 'due_date' | 'paid_date' | 'status'>> & {
  id: string
}
