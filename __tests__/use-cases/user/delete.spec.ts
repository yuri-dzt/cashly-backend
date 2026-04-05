import { describe, beforeEach, it, expect } from "vitest";

import { makeUser } from "../../factories/entities/user";
import { InMemoryUserRepository } from "../../mocks/repositories/user";
import { DeleteUserUseCase } from "../../../src/app/use-cases/user/delete";
import { DeleteUserUseCaseError } from "../../../src/app/use-cases/user/delete/error";

describe("DeleteUserUseCase", () => {
  let userRepo: InMemoryUserRepository;
  let sut: DeleteUserUseCase;

  beforeEach(() => {
    userRepo = new InMemoryUserRepository();
    sut = new DeleteUserUseCase(userRepo);
  });

  it("should not delete if user not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });

    expect(response).toBeInstanceOf(DeleteUserUseCaseError);
    expect((response as DeleteUserUseCaseError).message).toEqual("Error on delete user: User not found");
  });

  it("should delete user", async () => {
    const user = makeUser();
    userRepo.users.push(user);

    const response = await sut.execute({ id: user.id });

    expect(response).toBeUndefined();
    expect(userRepo.users).toHaveLength(0);
  });
});
