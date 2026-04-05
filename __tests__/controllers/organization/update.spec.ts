import { describe, it, expect, beforeEach, vi } from "vitest";

import { UpdateOrganizationUseCase } from "../../../src/app/use-cases/organization/update";
import { UpdateOrganizationController } from "../../../src/infra/controllers/organization/update";
import { UpdateOrganizationUseCaseError } from "../../../src/app/use-cases/organization/update/error";

describe("UpdateOrganizationController", () => {
  let useCase: UpdateOrganizationUseCase;
  let controller: UpdateOrganizationController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new UpdateOrganizationController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult = {
      id: "1",
      plan_id: "p1",
      name: "Updated Org",
      email: "o@t.com",
      is_active: true,
      email_is_verified: false,
      plan_started_at: Date.now(),
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      id: "1",
      name: "Updated Org",
    });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new UpdateOrganizationUseCaseError("Organization not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      id: "invalid-id",
      name: "Updated Org",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on update organization: Organization not found",
    });
  });
});
