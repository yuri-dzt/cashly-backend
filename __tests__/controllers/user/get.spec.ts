import { describe, it, expect, beforeEach, vi } from "vitest";

import { IUserDto } from "../../../src/contracts/dtos/user";
import { UserRole } from "../../../src/domain/entities/user/enum";
import { GetUsersUseCase } from "../../../src/app/use-cases/user/get";
import { GetUsersController } from "../../../src/infra/controllers/user/get";
import { GetUsersUseCaseError } from "../../../src/app/use-cases/user/get/error";

describe("GetUsersController", () => {
  let useCase: GetUsersUseCase;
  let controller: GetUsersController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new GetUsersController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult: IUserDto[] = [
      {
        id: "1",
        organization_id: "org-1",
        name: "John",
        email: "john@test.com",
        role: UserRole.ADMIN,
        is_active: true,
        created_at: Date.now(),
      },
    ];

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new GetUsersUseCaseError("Error occurred while getting users");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on get users: Error occurred while getting users",
    });
  });
});
