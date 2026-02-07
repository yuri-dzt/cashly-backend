import { describe, it, expect } from "vitest";

import { Plan } from "../../../src/domain/entities/plan/plan";

describe("Plan", () => {
  it("should be able to create a plan", () => {
    const plan = new Plan({
      name: "Basic",
      price: 10000,
      max_users: 10,
      is_active: true,
    })

    expect(plan).toBeInstanceOf(Plan);
    expect(plan.name).toBe("Basic");
    expect(plan.price).toBe(10000);
    expect(plan.max_users).toBe(10);
    expect(plan.is_active).toBe(true);
  });
});
