import { describe, it, expect, beforeEach, vi } from "vitest";

import { IOrganizationDto } from "../../../src/contracts/dtos/organization";
import { GetOrganizationsUseCase } from "../../../src/app/use-cases/organization/get";
import { GetOrganizationsController } from "../../../src/infra/controllers/organization/get";
import { GetOrganizationsUseCaseError } from "../../../src/app/use-cases/organization/get/error";

describe("GetOrganizationsController", () => {
  let useCase: GetOrganizationsUseCase;
  let controller: GetOrganizationsController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new GetOrganizationsController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult: IOrganizationDto[] = [
      {
        id: "1",
        plan_id: "p1",
        name: "Org",
        email: "o@t.com",
        is_active: true,
        email_is_verified: false,
        plan_started_at: Date.now(),
        created_at: Date.now(),
      },
    ];

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle();

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new GetOrganizationsUseCaseError("Error occurred while getting organizations");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle();

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on get organizations: Error occurred while getting organizations",
    });
  });

  it("should return 200 with empty array", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce([]);

    const response = await controller.handle();

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual([]);
  });
});
