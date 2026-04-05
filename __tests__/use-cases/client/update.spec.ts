import { describe, beforeEach, it, expect } from "vitest";

import { makeClient } from "../../factories/entities/client";
import { InMemoryClientRepository } from "../../mocks/repositories/client";
import { UpdateClientUseCase } from "../../../src/app/use-cases/client/update";
import { UpdateClientUseCaseError } from "../../../src/app/use-cases/client/update/error";

describe("UpdateClientUseCase", () => {
  let clientRepo: InMemoryClientRepository;
  let sut: UpdateClientUseCase;

  beforeEach(() => {
    clientRepo = new InMemoryClientRepository();
    sut = new UpdateClientUseCase(clientRepo);
  });

  it("should not update if client not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(UpdateClientUseCaseError);
    expect((response as UpdateClientUseCaseError).message).toEqual("Error on update client: Client not found");
  });

  it("should update client", async () => {
    const client = makeClient();
    clientRepo.clients.push(client);

    const response = await sut.execute({
      id: client.id,
      name: "Updated Client",
      email: "updated@test.com",
    });

    expect(response).not.toBeInstanceOf(UpdateClientUseCaseError);
    expect(clientRepo.clients[0].name).toEqual("Updated Client");
    expect(clientRepo.clients[0].email).toEqual("updated@test.com");
  });
});
