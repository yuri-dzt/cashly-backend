import { describe, beforeEach, it, expect } from "vitest";

import { HashServiceMock } from "../../mocks/services/hash";
import { IHashService } from "../../../src/contracts/services/hash";
import { InMemoryUserRepository } from "../../mocks/repositories/user";
import { InMemoryAccountRepository } from "../../mocks/repositories/account";
import { makeUser } from "../../factories/entities/user";
import { UpdateUserUseCase } from "../../../src/app/use-cases/user/update";
import { UpdateUserUseCaseError } from "../../../src/app/use-cases/user/update/error";

describe("UpdateUserUseCase", () => {
  let userRepo: InMemoryUserRepository;
  let accountRepo: InMemoryAccountRepository;
  let hashService: IHashService;
  let sut: UpdateUserUseCase;

  beforeEach(() => {
    userRepo = new InMemoryUserRepository();
    accountRepo = new InMemoryAccountRepository();
    hashService = new HashServiceMock();
    sut = new UpdateUserUseCase(userRepo, accountRepo, hashService);
  });

  it("should not update if user not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(UpdateUserUseCaseError);
    expect((response as UpdateUserUseCaseError).message).toEqual("Error on update user: User not found");
  });

  it("should update user", async () => {
    const user = makeUser();
    userRepo.users.push(user);

    const response = await sut.execute({
      id: user.id,
      name: "New Name",
    });

    expect(response).not.toBeInstanceOf(UpdateUserUseCaseError);
    expect((response as any).name).toEqual("New Name");
  });
});
