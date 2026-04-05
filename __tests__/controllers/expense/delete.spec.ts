import { describe, it, expect, beforeEach, vi } from "vitest";

import { DeleteExpenseUseCase } from "../../../src/app/use-cases/expense/delete";
import { DeleteExpenseController } from "../../../src/infra/controllers/expense/delete";
import { DeleteExpenseUseCaseError } from "../../../src/app/use-cases/expense/delete/error";

describe("DeleteExpenseController", () => {
  let useCase: DeleteExpenseUseCase;
  let controller: DeleteExpenseController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new DeleteExpenseController(useCase);
  });

  it("should return 204 when delete succeeds", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce(undefined);

    const response = await controller.handle({ id: "123" });

    expect(response.status_code).toBe(204);
    expect(response.body).toBeUndefined();
  });

  it("should return 400 when use case returns error", async () => {
    const error = new DeleteExpenseUseCaseError("Expense not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ id: "invalid-id" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on delete expense: Expense not found",
    });
  });
});
