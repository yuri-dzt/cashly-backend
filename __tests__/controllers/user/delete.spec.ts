import { describe, it, expect, beforeEach, vi } from "vitest";

import { DeleteUserUseCase } from "../../../src/app/use-cases/user/delete";
import { DeleteUserController } from "../../../src/infra/controllers/user/delete";
import { DeleteUserUseCaseError } from "../../../src/app/use-cases/user/delete/error";

describe("DeleteUserController", () => {
  let useCase: DeleteUserUseCase;
  let controller: DeleteUserController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new DeleteUserController(useCase);
  });

  it("should return 204 when delete succeeds", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce(undefined);

    const response = await controller.handle({ id: "123" });

    expect(response.status_code).toBe(204);
    expect(response.body).toBeUndefined();
  });

  it("should return 400 when use case returns error", async () => {
    const error = new DeleteUserUseCaseError("User not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ id: "123" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on delete user: User not found",
    });
  });
});
