import { describe, beforeEach, it, expect, vi } from "vitest";

import { makePlan } from "../../factories/entities/plan";
import { InMemoryPlanRepository } from "../../mocks/repositories/plan";
import { GetPlansUseCase } from "../../../src/app/use-cases/plan/get";
import { GetPlansUseCaseError } from "../../../src/app/use-cases/plan/get/error";

describe("GetPlansUseCase", () => {
  let planRepo: InMemoryPlanRepository;
  let sut: GetPlansUseCase;

  beforeEach(() => {
    planRepo = new InMemoryPlanRepository();
    sut = new GetPlansUseCase(planRepo);
  });

  it("should return GetPlansUseCaseError when repository throws error", async () => {
    vi.spyOn(planRepo, "getAll").mockRejectedValueOnce(
      new Error("Repository error")
    );

    const response = await sut.execute();

    expect(response).toBeInstanceOf(GetPlansUseCaseError);
    expect((response as GetPlansUseCaseError).message).toEqual("Error on get plans: Error occurred while getting plans");
  });

  it("should return an empty array if no plans found", async () => {
    const response = await sut.execute();

    expect(response).toHaveLength(0);
  });

  it("should return plans", async () => {
    const plan = makePlan();
    planRepo.plans.push(plan);

    const response = await sut.execute();

    expect(response).toHaveLength(1);
  });
});
