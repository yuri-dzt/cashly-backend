import { Plan, PlanProps } from "../../../src/domain/entities/plan/plan";

export const makePlan = (override?: Partial<PlanProps>) => {
  return new Plan({
    id: "1",
    name: "Basic",
    price: 10000,
    max_users: 10,
    max_contacts: 100,
    is_active: true,
    ...override,
  });
};
