import { UserRole } from "../../../src/domain/entities/user/enum";
import { User, UserProps } from "../../../src/domain/entities/user/user";

export const makeUser = (override?: Partial<UserProps>) => {
  return new User({
    id: "1",
    organization_id: "org-1",
    email: "user@test.com",
    name: "Test User",
    password: "1234",
    role: UserRole.ADMIN,
    is_active: true,
    ...override,
  });
};
