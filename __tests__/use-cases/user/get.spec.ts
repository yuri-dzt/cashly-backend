import { describe, beforeEach, it, expect, vi } from "vitest";

import { makeUser } from "../../factories/entities/user";
import { InMemoryUserRepository } from "../../mocks/repositories/user";
import { GetUsersUseCase } from "../../../src/app/use-cases/user/get";
import { GetUsersUseCaseError } from "../../../src/app/use-cases/user/get/error";

describe("GetUsersUseCase", () => {
  let userRepo: InMemoryUserRepository;
  let sut: GetUsersUseCase;

  beforeEach(() => {
    userRepo = new InMemoryUserRepository();
    sut = new GetUsersUseCase(userRepo);
  });

  it("should return error when repository throws", async () => {
    vi.spyOn(userRepo, "getAllByOrganization").mockRejectedValueOnce(
      new Error("Repository error")
    );

    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toBeInstanceOf(GetUsersUseCaseError);
    expect((response as GetUsersUseCaseError).message).toEqual("Error on get users: Error occurred while getting users");
  });

  it("should return empty array", async () => {
    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toHaveLength(0);
  });

  it("should return users", async () => {
    const user = makeUser({ organization_id: "org-1" });
    userRepo.users.push(user);

    const response = await sut.execute({ organization_id: "org-1" });

    expect(response).toHaveLength(1);
  });
});
