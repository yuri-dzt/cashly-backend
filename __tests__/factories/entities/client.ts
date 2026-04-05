import { Client, ClientProps } from "../../../src/domain/entities/client/client";

export const makeClient = (override?: Partial<ClientProps>) => {
  return new Client({
    id: "1",
    organization_id: "org-1",
    name: "Test Client",
    email: "client@test.com",
    ...override,
  });
};
