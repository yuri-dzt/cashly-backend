import { describe, it, expect, beforeEach, vi } from "vitest";

import { CreateExpenseUseCase } from "../../../src/app/use-cases/expense/create";
import { CreateExpenseController } from "../../../src/infra/controllers/expense/create";
import { CreateExpenseUseCaseError } from "../../../src/app/use-cases/expense/create/error";
import { FinancialStatus } from "../../../src/domain/entities/expense/enum";

describe("CreateExpenseController", () => {
  let useCase: CreateExpenseUseCase;
  let controller: CreateExpenseController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new CreateExpenseController(useCase);
  });

  it("should return 201 when use case succeeds", async () => {
    const fakeResult = {
      id: "123",
      organization_id: "org-1",
      name: "Office Rent",
      value: 5000,
      due_date: Date.now(),
      status: FinancialStatus.OPEN,
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      organization_id: "org-1",
      name: "Office Rent",
      value: 5000,
      due_date: Date.now(),
    });

    expect(response.status_code).toBe(201);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new CreateExpenseUseCaseError("Error occurred while creating expense");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      organization_id: "org-1",
      name: "Office Rent",
      value: 5000,
      due_date: Date.now(),
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on create expense: Error occurred while creating expense",
    });
  });
});
