import { describe, it, expect, beforeEach, vi } from "vitest";

import { IPlanDto } from "../../../src/contracts/dtos/plan";
import { GetPlansUseCase } from "../../../src/app/use-cases/plan/get";
import { GetPlansController } from "../../../src/infra/controllers/plan/get";
import { GetPlansUseCaseError } from "../../../src/app/use-cases/plan/get/error";

describe("GetPlansController", () => {
  let useCase: GetPlansUseCase;
  let controller: GetPlansController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new GetPlansController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult: IPlanDto[] = [
      {
        id: "1",
        name: "Basic",
        price: 10000,
        is_active: true,
        max_users: 10,
        max_contacts: 100,
        created_at: Date.now(),
      },
    ];

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle();

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new GetPlansUseCaseError("Error occurred while getting plans");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle();

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on get plans: Error occurred while getting plans",
    });
  });

  it("should return 200 with empty array", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce([]);

    const response = await controller.handle();

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual([]);
  });
});
