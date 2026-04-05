import { IRecurringExpense } from "../../../../domain/entities/recurring-expense/recurring-expense"

export type DeleteRecurringExpenseUseCaseInput = Pick<IRecurringExpense, 'id'>
