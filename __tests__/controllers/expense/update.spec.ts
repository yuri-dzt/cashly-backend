import { describe, it, expect, beforeEach, vi } from "vitest";

import { UpdateExpenseUseCase } from "../../../src/app/use-cases/expense/update";
import { UpdateExpenseController } from "../../../src/infra/controllers/expense/update";
import { UpdateExpenseUseCaseError } from "../../../src/app/use-cases/expense/update/error";
import { FinancialStatus } from "../../../src/domain/entities/expense/enum";

describe("UpdateExpenseController", () => {
  let useCase: UpdateExpenseUseCase;
  let controller: UpdateExpenseController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new UpdateExpenseController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult = {
      id: "123",
      organization_id: "org-1",
      name: "Updated Expense",
      value: 6000,
      due_date: Date.now(),
      status: FinancialStatus.PAID,
      paid_date: Date.now(),
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      id: "123",
      name: "Updated Expense",
    });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new UpdateExpenseUseCaseError("Expense not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      id: "invalid-id",
      name: "Updated Expense",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on update expense: Expense not found",
    });
  });
});
