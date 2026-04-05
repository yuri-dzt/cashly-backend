import { describe, beforeEach, it, expect } from "vitest";

import { makeClient } from "../../factories/entities/client";
import { InMemoryClientRepository } from "../../mocks/repositories/client";
import { DeleteClientUseCase } from "../../../src/app/use-cases/client/delete";
import { DeleteClientUseCaseError } from "../../../src/app/use-cases/client/delete/error";

describe("DeleteClientUseCase", () => {
  let clientRepo: InMemoryClientRepository;
  let sut: DeleteClientUseCase;

  beforeEach(() => {
    clientRepo = new InMemoryClientRepository();
    sut = new DeleteClientUseCase(clientRepo);
  });

  it("should not delete if client not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(DeleteClientUseCaseError);
    expect((response as DeleteClientUseCaseError).message).toEqual("Error on delete client: Client not found");
  });

  it("should delete client", async () => {
    const client = makeClient();
    clientRepo.clients.push(client);

    const response = await sut.execute({ id: client.id });

    expect(response).toBeUndefined();
    expect(clientRepo.clients).toHaveLength(0);
  });
});
