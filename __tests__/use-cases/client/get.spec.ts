import { describe, beforeEach, it, expect, vi } from "vitest";

import { makeClient } from "../../factories/entities/client";
import { InMemoryClientRepository } from "../../mocks/repositories/client";
import { GetClientsUseCase } from "../../../src/app/use-cases/client/get";
import { GetClientsUseCaseError } from "../../../src/app/use-cases/client/get/error";

describe("GetClientsUseCase", () => {
  let clientRepo: InMemoryClientRepository;
  let sut: GetClientsUseCase;

  beforeEach(() => {
    clientRepo = new InMemoryClientRepository();
    sut = new GetClientsUseCase(clientRepo);
  });

  it("should return error when repository throws", async () => {
    vi.spyOn(clientRepo, "getAllByOrganization").mockRejectedValueOnce(
      new Error("Repository error")
    );

    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toBeInstanceOf(GetClientsUseCaseError);
    expect((response as GetClientsUseCaseError).message).toEqual("Error on get clients: Error occurred while getting clients");
  });

  it("should return empty array", async () => {
    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toHaveLength(0);
  });

  it("should return clients for organization", async () => {
    const client = makeClient({ organization_id: "org-1" });
    clientRepo.clients.push(client);

    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toHaveLength(1);
  });
});
