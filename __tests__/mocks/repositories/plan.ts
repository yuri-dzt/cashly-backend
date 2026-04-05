import { Plan } from "../../../src/domain/entities/plan/plan";
import { IPlanRepository } from "../../../src/contracts/repositories/plan";

export class InMemoryPlanRepository implements IPlanRepository {
  public plans: Plan[] = [];

  async create(entity: Plan): Promise<void | Error> {
    this.plans.push(entity);
  }

  async update(entity: Plan): Promise<void | Error> {
    const index = this.plans.findIndex(c => c.id === entity.id)

    this.plans[index] = entity;
  }

  async delete(id: string): Promise<void | Error> {
    this.plans = this.plans.filter(c => c.id !== id);
  }

  async findById(id: string): Promise<Plan | undefined> {
    return this.plans.find(c => c.id === id);
  }

  async getAll(): Promise<Plan[]> {
    return this.plans;
  }
}
