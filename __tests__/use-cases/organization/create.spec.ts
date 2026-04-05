import { describe, beforeEach, it, expect } from "vitest";

import { makePlan } from "../../factories/entities/plan";
import { InMemoryPlanRepository } from "../../mocks/repositories/plan";
import { InMemoryOrganizationRepository } from "../../mocks/repositories/organization";
import { CreateOrganizationUseCase } from "../../../src/app/use-cases/organization/create";
import { CreateOrganizationUseCaseError } from "../../../src/app/use-cases/organization/create/error";

describe("CreateOrganizationUseCase", () => {
  let planRepo: InMemoryPlanRepository;
  let organizationRepo: InMemoryOrganizationRepository;
  let sut: CreateOrganizationUseCase;

  beforeEach(() => {
    planRepo = new InMemoryPlanRepository();
    organizationRepo = new InMemoryOrganizationRepository();
    sut = new CreateOrganizationUseCase(planRepo, organizationRepo);
  });

  it("should not create if plan not found", async () => {
    const response = await sut.execute({
      name: "Test Org",
      email: "org@test.com",
      plan_id: "invalid-id",
    });

    expect(response).toBeInstanceOf(CreateOrganizationUseCaseError);
  });

  it("should not create if plan is not active", async () => {
    const plan = makePlan({ is_active: false });
    planRepo.plans.push(plan);

    const response = await sut.execute({
      name: "Test Org",
      email: "org@test.com",
      plan_id: plan.id,
    });

    expect(response).toBeInstanceOf(CreateOrganizationUseCaseError);
  });

  it("should create an organization", async () => {
    const plan = makePlan({ is_active: true });
    planRepo.plans.push(plan);

    const response = await sut.execute({
      name: "Test Org",
      email: "org@test.com",
      plan_id: plan.id,
    });

    expect(response).not.toBeInstanceOf(CreateOrganizationUseCaseError);
    expect(organizationRepo.organizations).toHaveLength(1);
  });
});
