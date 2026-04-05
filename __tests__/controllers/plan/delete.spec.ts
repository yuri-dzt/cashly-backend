import { describe, it, expect, beforeEach, vi } from "vitest";

import { DeletePlanUseCase } from "../../../src/app/use-cases/plan/delete";
import { DeletePlanController } from "../../../src/infra/controllers/plan/delete";
import { DeletePlanUseCaseError } from "../../../src/app/use-cases/plan/delete/error";

describe("DeletePlanController", () => {
  let useCase: DeletePlanUseCase;
  let controller: DeletePlanController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new DeletePlanController(useCase);
  });

  it("should return 204 when delete succeeds", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce(undefined);

    const response = await controller.handle({ id: "123" });

    expect(response.status_code).toBe(204);
    expect(response.body).toBeUndefined();
  });

  it("should return 400 when use case returns error", async () => {
    const error = new DeletePlanUseCaseError("Plan not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ id: "invalid-id" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on delete plan: Plan not found",
    });
  });

  it("should call use case with correct params", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce(undefined);

    const input = { id: "123" };

    await controller.handle(input);

    expect(useCase.execute).toHaveBeenCalledWith(input);
  });
});
