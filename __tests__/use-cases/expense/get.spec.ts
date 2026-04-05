import { describe, beforeEach, it, expect, vi } from "vitest";

import { makeExpense } from "../../factories/entities/expense";
import { InMemoryExpenseRepository } from "../../mocks/repositories/expense";
import { GetExpensesUseCase } from "../../../src/app/use-cases/expense/get";
import { GetExpensesUseCaseError } from "../../../src/app/use-cases/expense/get/error";

describe("GetExpensesUseCase", () => {
  let expenseRepo: InMemoryExpenseRepository;
  let sut: GetExpensesUseCase;

  beforeEach(() => {
    expenseRepo = new InMemoryExpenseRepository();
    sut = new GetExpensesUseCase(expenseRepo);
  });

  it("should return error when repository throws", async () => {
    vi.spyOn(expenseRepo, "getAllByOrganization").mockRejectedValueOnce(
      new Error("Repository error")
    );

    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toBeInstanceOf(GetExpensesUseCaseError);
    expect((response as GetExpensesUseCaseError).message).toEqual("Error on get expenses: Error occurred while getting expenses");
  });

  it("should return empty array", async () => {
    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toHaveLength(0);
  });

  it("should return expenses for organization", async () => {
    const expense = makeExpense({ organization_id: "org-1" });
    expenseRepo.expenses.push(expense);

    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toHaveLength(1);
  });
});
