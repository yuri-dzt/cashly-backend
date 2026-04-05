import { describe, beforeEach, it, expect } from "vitest";

import { InMemoryExpenseRepository } from "../../mocks/repositories/expense";
import { CreateExpenseUseCase } from "../../../src/app/use-cases/expense/create";
import { CreateExpenseUseCaseError } from "../../../src/app/use-cases/expense/create/error";

describe("CreateExpenseUseCase", () => {
  let expenseRepo: InMemoryExpenseRepository;
  let sut: CreateExpenseUseCase;

  beforeEach(() => {
    expenseRepo = new InMemoryExpenseRepository();
    sut = new CreateExpenseUseCase(expenseRepo);
  });

  it("should create an expense", async () => {
    const response = await sut.execute({
      organization_id: "org-1",
      name: "Office Rent",
      value: 5000,
      due_date: Date.now(),
    });

    expect(response).not.toBeInstanceOf(CreateExpenseUseCaseError);
    expect(expenseRepo.expenses).toHaveLength(1);
  });
});
