import { describe, beforeEach, it, expect } from "vitest";

import { InMemoryClientRepository } from "../../mocks/repositories/client";
import { CreateClientUseCase } from "../../../src/app/use-cases/client/create";
import { CreateClientUseCaseError } from "../../../src/app/use-cases/client/create/error";

describe("CreateClientUseCase", () => {
  let clientRepo: InMemoryClientRepository;
  let sut: CreateClientUseCase;

  beforeEach(() => {
    clientRepo = new InMemoryClientRepository();
    sut = new CreateClientUseCase(clientRepo);
  });

  it("should create a client", async () => {
    const response = await sut.execute({
      organization_id: "org-1",
      name: "John Client",
      email: "client@test.com",
      document: "12345678900",
    });

    expect(response).not.toBeInstanceOf(CreateClientUseCaseError);
    expect(clientRepo.clients).toHaveLength(1);
  });
});
