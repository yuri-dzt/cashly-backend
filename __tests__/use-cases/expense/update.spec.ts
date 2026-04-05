import { describe, beforeEach, it, expect } from "vitest";

import { makeExpense } from "../../factories/entities/expense";
import { InMemoryExpenseRepository } from "../../mocks/repositories/expense";
import { UpdateExpenseUseCase } from "../../../src/app/use-cases/expense/update";
import { UpdateExpenseUseCaseError } from "../../../src/app/use-cases/expense/update/error";
import { FinancialStatus } from "../../../src/domain/entities/expense/enum";

describe("UpdateExpenseUseCase", () => {
  let expenseRepo: InMemoryExpenseRepository;
  let sut: UpdateExpenseUseCase;

  beforeEach(() => {
    expenseRepo = new InMemoryExpenseRepository();
    sut = new UpdateExpenseUseCase(expenseRepo);
  });

  it("should not update if expense not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(UpdateExpenseUseCaseError);
    expect((response as UpdateExpenseUseCaseError).message).toEqual("Error on update expense: Expense not found");
  });

  it("should update expense", async () => {
    const expense = makeExpense();
    expenseRepo.expenses.push(expense);

    const response = await sut.execute({
      id: expense.id,
      name: "Updated Expense",
      status: FinancialStatus.PAID,
      paid_date: Date.now(),
    });

    expect(response).not.toBeInstanceOf(UpdateExpenseUseCaseError);
    expect(expenseRepo.expenses[0].name).toEqual("Updated Expense");
    expect(expenseRepo.expenses[0].status).toEqual(FinancialStatus.PAID);
  });
});
