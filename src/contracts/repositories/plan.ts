import { IRepository } from "."
import { Plan, PlansCollection } from "../../domain/entities/plan/plan"

export interface IPlanRepository extends IRepository<Plan> {
  getAll: () => Promise<PlansCollection>
}