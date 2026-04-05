import { describe, it, expect } from "vitest";
import { Client } from "../../../src/domain/entities/client/client";

describe("Client", () => {
  it("should be able to create a client", () => {
    const client = new Client({
      organization_id: "org-1",
      name: "John Client",
      email: "client@test.com",
      document: "12345678900",
    });

    expect(client).toBeInstanceOf(Client);
    expect(client.name).toBe("John Client");
    expect(client.organization_id).toBe("org-1");
  });

  it("should be able to update a client", () => {
    const client = new Client({
      organization_id: "org-1",
      name: "John Client",
    });

    client.update({ name: "Jane Client", email: "jane@test.com" });

    expect(client.name).toBe("Jane Client");
    expect(client.email).toBe("jane@test.com");
    expect(client.updated_at).toBeDefined();
  });
});
