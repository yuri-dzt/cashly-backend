import { describe, it, expect } from "vitest";
import { UserRole } from "../../../src/domain/entities/user/enum";
import { User } from "../../../src/domain/entities/user/user";

describe("User", () => {
  it("should be able to create a user", () => {
    const user = new User({
      organization_id: "org-1",
      name: "John Doe",
      email: "john@test.com",
      password: "1234",
      role: UserRole.ADMIN,
      is_active: true,
    });

    expect(user).toBeInstanceOf(User);
    expect(user.name).toBe("John Doe");
    expect(user.role).toBe(UserRole.ADMIN);
    expect(user.organization_id).toBe("org-1");
  });

  it("should be able to update a user", () => {
    const user = new User({
      organization_id: "org-1",
      name: "John Doe",
      email: "john@test.com",
      password: "1234",
      role: UserRole.ADMIN,
      is_active: true,
    });

    user.update({ name: "Jane Doe", role: UserRole.USER });

    expect(user.name).toBe("Jane Doe");
    expect(user.role).toBe(UserRole.USER);
    expect(user.updated_at).toBeDefined();
  });
});
