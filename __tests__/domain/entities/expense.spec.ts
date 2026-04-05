import { describe, it, expect } from "vitest";
import { FinancialStatus } from "../../../src/domain/entities/expense/enum";
import { Expense } from "../../../src/domain/entities/expense/expense";

describe("Expense", () => {
  it("should be able to create an expense", () => {
    const expense = new Expense({
      organization_id: "org-1",
      name: "Office Rent",
      value: 5000,
      due_date: Date.now(),
    });

    expect(expense).toBeInstanceOf(Expense);
    expect(expense.name).toBe("Office Rent");
    expect(expense.status).toBe(FinancialStatus.OPEN);
  });

  it("should be able to update an expense", () => {
    const expense = new Expense({
      organization_id: "org-1",
      name: "Office Rent",
      value: 5000,
      due_date: Date.now(),
    });

    expense.update({ status: FinancialStatus.PAID, paid_date: Date.now() });

    expect(expense.status).toBe(FinancialStatus.PAID);
    expect(expense.paid_date).toBeDefined();
    expect(expense.updated_at).toBeDefined();
  });
});
