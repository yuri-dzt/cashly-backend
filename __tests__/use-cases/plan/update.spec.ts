import { describe, beforeEach, it, expect } from "vitest";

import { makePlan } from "../../factories/entities/plan";
import { InMemoryPlanRepository } from "../../mocks/repositories/plan";
import { UpdatePlanUseCase } from "../../../src/app/use-cases/plan/update";
import { UpdatePlanUseCaseError } from "../../../src/app/use-cases/plan/update/error";

describe("UpdatePlanUseCase", () => {
  let planRepo: InMemoryPlanRepository;
  let sut: UpdatePlanUseCase;

  beforeEach(() => {
    planRepo = new InMemoryPlanRepository();
    sut = new UpdatePlanUseCase(planRepo);
  });

  it("should not be able to update if plan not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(UpdatePlanUseCaseError);
    expect((response as UpdatePlanUseCaseError).message).toEqual("Error on update plan: Plan not found");
  });

  it("should update plan name", async () => {
    const plan = makePlan();
    planRepo.plans.push(plan);

    const response = await sut.execute({
      id: plan.id,
      name: "Premium",
    });

    expect(response).not.toBeInstanceOf(UpdatePlanUseCaseError);
    expect(planRepo.plans[0].name).toEqual("Premium");
  });

  it("should update plan price and max_users", async () => {
    const plan = makePlan();
    planRepo.plans.push(plan);

    const response = await sut.execute({
      id: plan.id,
      price: 20000,
      max_users: 50,
    });

    expect(response).not.toBeInstanceOf(UpdatePlanUseCaseError);
    expect(planRepo.plans[0].price).toEqual(20000);
    expect(planRepo.plans[0].max_users).toEqual(50);
  });

  it("should deactivate a plan", async () => {
    const plan = makePlan({ is_active: true });
    planRepo.plans.push(plan);

    const response = await sut.execute({
      id: plan.id,
      is_active: false,
    });

    expect(response).not.toBeInstanceOf(UpdatePlanUseCaseError);
    expect(planRepo.plans[0].is_active).toEqual(false);
  });
});
