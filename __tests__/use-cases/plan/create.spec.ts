import { describe, beforeEach, it, expect } from "vitest";

import { makePlan } from "../../factories/entities/plan";
import { InMemoryPlanRepository } from "../../mocks/repositories/plan";
import { makeSystemOperator } from "../../factories/entities/system-operator";
import { SystemOperatorRole } from "../../../src/domain/entities/system-operator/enum";
import { InMemorySystemOperatorRepository } from "../../mocks/repositories/system-operator";
import { CreatePlanUseCase } from "../../../src/app/use-cases/plan/create";
import { CreatePlanUseCaseError } from "../../../src/app/use-cases/plan/create/error";

describe("CreatePlanUseCase", () => {
  let planRepo: InMemoryPlanRepository;
  let systemOperatorRepo: InMemorySystemOperatorRepository;
  let sut: CreatePlanUseCase;

  beforeEach(() => {
    planRepo = new InMemoryPlanRepository();
    systemOperatorRepo = new InMemorySystemOperatorRepository();
    sut = new CreatePlanUseCase(planRepo, systemOperatorRepo);
  });

  it("should not be able to create a plan if system operator not found", async () => {
    const response = await sut.execute({
      name: "Basic",
      price: 10000,
      max_users: 10,
      system_operator_id: "invalid-id",
    });

    expect(response).toBeInstanceOf(CreatePlanUseCaseError);
    expect((response as CreatePlanUseCaseError).message).toEqual("Error on create plan: System operator not found");
  });

  it("should not be able to create a plan if system operator is not SUPER_ADMIN", async () => {
    const operator = makeSystemOperator({ role: SystemOperatorRole.SUPPORT });
    systemOperatorRepo.system_operators.push(operator);

    const response = await sut.execute({
      name: "Basic",
      price: 10000,
      max_users: 10,
      system_operator_id: operator.id,
    });

    expect(response).toBeInstanceOf(CreatePlanUseCaseError);
    expect((response as CreatePlanUseCaseError).message).toEqual("Error on create plan: System operator does not have permission to create plan");
  });

  it("should create a plan", async () => {
    const operator = makeSystemOperator({ role: SystemOperatorRole.SUPER_ADMIN });
    systemOperatorRepo.system_operators.push(operator);

    const response = await sut.execute({
      name: "Basic",
      price: 10000,
      max_users: 10,
      max_contacts: 100,
      system_operator_id: operator.id,
    });

    expect(response).not.toBeInstanceOf(CreatePlanUseCaseError);
    expect(planRepo.plans).toHaveLength(1);
    expect(planRepo.plans[0].name).toEqual("Basic");
  });
});
