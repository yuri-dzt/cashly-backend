import { describe, it, expect, beforeEach, vi } from "vitest";

import { CreateClientUseCase } from "../../../src/app/use-cases/client/create";
import { CreateClientController } from "../../../src/infra/controllers/client/create";
import { CreateClientUseCaseError } from "../../../src/app/use-cases/client/create/error";

describe("CreateClientController", () => {
  let useCase: CreateClientUseCase;
  let controller: CreateClientController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new CreateClientController(useCase);
  });

  it("should return 201 when use case succeeds", async () => {
    const fakeResult = {
      id: "123",
      organization_id: "org-1",
      name: "John Client",
      email: "client@test.com",
      document: "12345678900",
      created_at: Date.now(),
    };

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({
      organization_id: "org-1",
      name: "John Client",
      email: "client@test.com",
      document: "12345678900",
    });

    expect(response.status_code).toBe(201);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new CreateClientUseCaseError("Error occurred while creating client");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({
      organization_id: "org-1",
      name: "John Client",
    });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on create client: Error occurred while creating client",
    });
  });
});
