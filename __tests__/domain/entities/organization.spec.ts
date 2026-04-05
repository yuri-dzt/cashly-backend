import { describe, it, expect } from "vitest";
import { Organization } from "../../../src/domain/entities/organization/organization";

describe("Organization", () => {
  it("should be able to create an organization", () => {
    const org = new Organization({
      plan_id: "plan-1",
      name: "Test Org",
      email: "org@test.com",
      is_active: true,
    });

    expect(org).toBeInstanceOf(Organization);
    expect(org.name).toBe("Test Org");
    expect(org.is_active).toBe(true);
    expect(org.email_is_verified).toBe(false);
  });

  it("should be able to update an organization", () => {
    const org = new Organization({
      plan_id: "plan-1",
      name: "Test Org",
      email: "org@test.com",
      is_active: true,
    });

    org.update({ name: "Updated Org", is_active: false });

    expect(org.name).toBe("Updated Org");
    expect(org.is_active).toBe(false);
    expect(org.updated_at).toBeDefined();
  });
});
