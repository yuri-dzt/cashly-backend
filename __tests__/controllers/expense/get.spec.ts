import { describe, it, expect, beforeEach, vi } from "vitest";

import { IExpenseDto } from "../../../src/contracts/dtos/expense";
import { GetExpensesUseCase } from "../../../src/app/use-cases/expense/get";
import { GetExpensesController } from "../../../src/infra/controllers/expense/get";
import { GetExpensesUseCaseError } from "../../../src/app/use-cases/expense/get/error";
import { FinancialStatus } from "../../../src/domain/entities/expense/enum";

describe("GetExpensesController", () => {
  let useCase: GetExpensesUseCase;
  let controller: GetExpensesController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new GetExpensesController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult: IExpenseDto[] = [
      {
        id: "1",
        organization_id: "org-1",
        name: "Office Rent",
        value: 5000,
        due_date: Date.now(),
        status: FinancialStatus.OPEN,
        created_at: Date.now(),
      },
    ];

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new GetExpensesUseCaseError("Error occurred while getting expenses");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on get expenses: Error occurred while getting expenses",
    });
  });

  it("should return 200 with empty array", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce([]);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual([]);
  });
});
