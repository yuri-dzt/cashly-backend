import { describe, beforeEach, it, expect } from "vitest";

import { makePlan } from "../../factories/entities/plan";
import { InMemoryPlanRepository } from "../../mocks/repositories/plan";
import { DeletePlanUseCase } from "../../../src/app/use-cases/plan/delete";
import { DeletePlanUseCaseError } from "../../../src/app/use-cases/plan/delete/error";

describe("DeletePlanUseCase", () => {
  let planRepo: InMemoryPlanRepository;
  let sut: DeletePlanUseCase;

  beforeEach(() => {
    planRepo = new InMemoryPlanRepository();
    sut = new DeletePlanUseCase(planRepo);
  });

  it("should not be able to delete if plan not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(DeletePlanUseCaseError);
    expect((response as DeletePlanUseCaseError).message).toEqual("Error on delete plan: Plan not found");
  });

  it("should delete plan", async () => {
    const plan = makePlan();
    planRepo.plans.push(plan);

    const response = await sut.execute({ id: plan.id });

    expect(response).toBeUndefined();
    expect(planRepo.plans).toHaveLength(0);
  });
});
