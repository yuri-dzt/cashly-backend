import { describe, it, expect, beforeEach, vi } from "vitest";

import { DeleteOrganizationUseCase } from "../../../src/app/use-cases/organization/delete";
import { DeleteOrganizationController } from "../../../src/infra/controllers/organization/delete";
import { DeleteOrganizationUseCaseError } from "../../../src/app/use-cases/organization/delete/error";

describe("DeleteOrganizationController", () => {
  let useCase: DeleteOrganizationUseCase;
  let controller: DeleteOrganizationController;

  beforeEach(() => {
    useCase = {
      execute: vi.fn(),
    } as any;

    controller = new DeleteOrganizationController(useCase);
  });

  it("should return 204 when delete succeeds", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce(undefined);

    const response = await controller.handle({ id: "123" });

    expect(response.status_code).toBe(204);
    expect(response.body).toBeUndefined();
  });

  it("should return 400 when use case returns error", async () => {
    const error = new DeleteOrganizationUseCaseError("Organization not found");

    vi.spyOn(useCase, "execute").mockResolvedValueOnce(error);

    const response = await controller.handle({ id: "invalid-id" });

    expect(response.status_code).toBe(400);
    expect(response.body).toEqual({
      message: "Error on delete organization: Organization not found",
    });
  });

  it("should call use case with correct params", async () => {
    vi.spyOn(useCase, "execute").mockResolvedValueOnce(undefined);

    const input = { id: "123" };

    await controller.handle(input);

    expect(useCase.execute).toHaveBeenCalledWith(input);
  });
});
