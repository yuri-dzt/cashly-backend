import { describe, it, expect, beforeEach, vi } from "vitest";

import { UserRole } from "../../../src/domain/entities/user/enum";
import { UpdateUserUseCase } from "../../../src/app/use-cases/user/update";
import { UpdateUserController } from "../../../src/infra/controllers/user/update";
import { UpdateUserUseCaseError } from "../../../src/app/use-cases/user/update/error";

describe("UpdateUserController", () => {
  let useCase: UpdateUserUseCase;
  let controller: UpdateUserController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new UpdateUserController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult = {
      id: "123",
      organization_id: "org-1",
      name: "John",
      email: "john@test.com",
      role: UserRole.ADMIN,
      is_active: true,
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      id: "123",
      name: "John",
    });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new UpdateUserUseCaseError("User not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      id: "123",
      name: "John",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on update user: User not found",
    });
  });
});
