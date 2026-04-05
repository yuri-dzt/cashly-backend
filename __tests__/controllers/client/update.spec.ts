import { describe, it, expect, beforeEach, vi } from "vitest";

import { UpdateClientUseCase } from "../../../src/app/use-cases/client/update";
import { UpdateClientController } from "../../../src/infra/controllers/client/update";
import { UpdateClientUseCaseError } from "../../../src/app/use-cases/client/update/error";

describe("UpdateClientController", () => {
  let useCase: UpdateClientUseCase;
  let controller: UpdateClientController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new UpdateClientController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult = {
      id: "123",
      organization_id: "org-1",
      name: "Updated Client",
      email: "updated@test.com",
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      id: "123",
      name: "Updated Client",
    });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new UpdateClientUseCaseError("Client not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      id: "invalid-id",
      name: "Updated Client",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on update client: Client not found",
    });
  });
});
