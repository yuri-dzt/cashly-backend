import { IExpense } from "../../../../domain/entities/expense/expense"

export type DeleteExpenseUseCaseInput = Pick<IExpense, 'id'>
