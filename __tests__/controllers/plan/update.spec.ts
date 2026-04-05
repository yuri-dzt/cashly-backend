import { describe, it, expect, beforeEach, vi } from "vitest";

import { UpdatePlanUseCase } from "../../../src/app/use-cases/plan/update";
import { UpdatePlanController } from "../../../src/infra/controllers/plan/update";
import { UpdatePlanUseCaseError } from "../../../src/app/use-cases/plan/update/error";

describe("UpdatePlanController", () => {
  let useCase: UpdatePlanUseCase;
  let controller: UpdatePlanController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new UpdatePlanController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult = {
      id: "123",
      name: "Premium",
      price: 20000,
      is_active: true,
      max_users: 50,
      max_contacts: 200,
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      id: "123",
      name: "Premium",
    });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new UpdatePlanUseCaseError("Plan not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      id: "invalid-id",
      name: "Premium",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on update plan: Plan not found",
    });
  });
});
