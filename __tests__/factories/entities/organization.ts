import { Organization, OrganizationProps } from "../../../src/domain/entities/organization/organization";

export const makeOrganization = (override?: Partial<OrganizationProps>) => {
  return new Organization({
    id: "1",
    plan_id: "plan-1",
    name: "Test Organization",
    email: "org@test.com",
    is_active: true,
    ...override,
  });
};
