import { describe, beforeEach, it, expect } from "vitest";

import { makeExpense } from "../../factories/entities/expense";
import { InMemoryExpenseRepository } from "../../mocks/repositories/expense";
import { DeleteExpenseUseCase } from "../../../src/app/use-cases/expense/delete";
import { DeleteExpenseUseCaseError } from "../../../src/app/use-cases/expense/delete/error";

describe("DeleteExpenseUseCase", () => {
  let expenseRepo: InMemoryExpenseRepository;
  let sut: DeleteExpenseUseCase;

  beforeEach(() => {
    expenseRepo = new InMemoryExpenseRepository();
    sut = new DeleteExpenseUseCase(expenseRepo);
  });

  it("should not delete if expense not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(DeleteExpenseUseCaseError);
    expect((response as DeleteExpenseUseCaseError).message).toEqual("Error on delete expense: Expense not found");
  });

  it("should delete expense", async () => {
    const expense = makeExpense();
    expenseRepo.expenses.push(expense);

    const response = await sut.execute({ id: expense.id });

    expect(response).toBeUndefined();
    expect(expenseRepo.expenses).toHaveLength(0);
  });
});
