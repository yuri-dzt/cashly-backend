import { describe, it, expect, beforeEach, vi } from "vitest";

import { UserRole } from "../../../src/domain/entities/user/enum";
import { CreateUserUseCase } from "../../../src/app/use-cases/user/create";
import { CreateUserController } from "../../../src/infra/controllers/user/create";
import { CreateUserUseCaseError } from "../../../src/app/use-cases/user/create/error";

describe("CreateUserController", () => {
  let useCase: CreateUserUseCase;
  let controller: CreateUserController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new CreateUserController(useCase);
  });

  it("should return 201 when use case succeeds", async () => {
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
      organization_id: "org-1",
      name: "John",
      email: "john@test.com",
      password: "123456",
      role: "ADMIN",
    });

    expect(response.status_code).toBe(201);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new CreateUserUseCaseError("Email already used");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      organization_id: "org-1",
      name: "John",
      email: "john@test.com",
      password: "123456",
      role: "ADMIN",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on create user: Email already used",
    });
  });
});
