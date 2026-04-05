import { describe, it, expect, beforeEach, vi } from "vitest";

import { CreatePlanUseCase } from "../../../src/app/use-cases/plan/create";
import { CreatePlanController } from "../../../src/infra/controllers/plan/create";
import { CreatePlanUseCaseError } from "../../../src/app/use-cases/plan/create/error";

describe("CreatePlanController", () => {
  let useCase: CreatePlanUseCase;
  let controller: CreatePlanController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new CreatePlanController(useCase);
  });

  it("should return 201 when use case succeeds", async () => {
    const fakeResult = {
      id: "123",
      name: "Basic",
      price: 10000,
      is_active: true,
      max_users: 10,
      max_contacts: 100,
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      name: "Basic",
      price: 10000,
      max_users: 10,
      max_contacts: 100,
      system_operator_id: "1",
    });

    expect(response.status_code).toBe(201);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new CreatePlanUseCaseError("System operator not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      name: "Basic",
      price: 10000,
      max_users: 10,
      system_operator_id: "invalid-id",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on create plan: System operator not found",
    });
  });
});
