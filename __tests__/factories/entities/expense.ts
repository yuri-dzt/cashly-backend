import { FinancialStatus } from "../../../src/domain/entities/expense/enum";
import { Expense, ExpenseProps } from "../../../src/domain/entities/expense/expense";

export const makeExpense = (override?: Partial<ExpenseProps>) => {
  return new Expense({
    id: "1",
    organization_id: "org-1",
    name: "Test Expense",
    value: 5000,
    due_date: Date.now(),
    status: FinancialStatus.OPEN,
    ...override,
  });
};
