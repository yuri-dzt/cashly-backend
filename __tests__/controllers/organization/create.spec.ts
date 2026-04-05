import { describe, it, expect, beforeEach, vi } from "vitest";

import { CreateOrganizationUseCase } from "../../../src/app/use-cases/organization/create";
import { CreateOrganizationController } from "../../../src/infra/controllers/organization/create";
import { CreateOrganizationUseCaseError } from "../../../src/app/use-cases/organization/create/error";

describe("CreateOrganizationController", () => {
  let useCase: CreateOrganizationUseCase;
  let controller: CreateOrganizationController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new CreateOrganizationController(useCase);
  });

  it("should return 201 when use case succeeds", async () => {
    const fakeResult = {
      id: "1",
      plan_id: "p1",
      name: "Org",
      email: "o@t.com",
      is_active: true,
      email_is_verified: false,
      plan_started_at: Date.now(),
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      name: "Org",
      email: "o@t.com",
      plan_id: "p1",
    });

    expect(response.status_code).toBe(201);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new CreateOrganizationUseCaseError("Plan not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      name: "Org",
      email: "o@t.com",
      plan_id: "invalid",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on create organization: Plan not found",
    });
  });
});
