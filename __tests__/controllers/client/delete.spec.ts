import { describe, it, expect, beforeEach, vi } from "vitest";

import { DeleteClientUseCase } from "../../../src/app/use-cases/client/delete";
import { DeleteClientController } from "../../../src/infra/controllers/client/delete";
import { DeleteClientUseCaseError } from "../../../src/app/use-cases/client/delete/error";

describe("DeleteClientController", () => {
  let useCase: DeleteClientUseCase;
  let controller: DeleteClientController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new DeleteClientController(useCase);
  });

  it("should return 204 when delete succeeds", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce(undefined);

    const response = await controller.handle({ id: "123" });

    expect(response.status_code).toBe(204);
    expect(response.body).toBeUndefined();
  });

  it("should return 400 when use case returns error", async () => {
    const error = new DeleteClientUseCaseError("Client not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ id: "invalid-id" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on delete client: Client not found",
    });
  });
});
