import { describe, it, expect, beforeEach, vi } from "vitest";

import { IClientDto } from "../../../src/contracts/dtos/client";
import { GetClientsUseCase } from "../../../src/app/use-cases/client/get";
import { GetClientsController } from "../../../src/infra/controllers/client/get";
import { GetClientsUseCaseError } from "../../../src/app/use-cases/client/get/error";

describe("GetClientsController", () => {
  let useCase: GetClientsUseCase;
  let controller: GetClientsController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new GetClientsController(useCase);
  });

  it("should return 200 when use case succeeds", async () => {
    const fakeResult: IClientDto[] = [
      {
        id: "1",
        organization_id: "org-1",
        name: "John Client",
        email: "client@test.com",
        created_at: Date.now(),
      },
    ];

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(fakeResult);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual(fakeResult);
  });

  it("should return 400 when use case returns error", async () => {
    const error = new GetClientsUseCaseError("Error occurred while getting clients");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on get clients: Error occurred while getting clients",
    });
  });

  it("should return 200 with empty array", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce([]);

    const response = await controller.handle({ organization_id: "org-1" });

    expect(response.status_code).toBe(200);
    expect(response.body).toEqual([]);
  });
});
