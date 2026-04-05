import { describe, beforeEach, it, expect } from "vitest";

import { HashServiceMock } from "../../mocks/services/hash";
import { IHashService } from "../../../src/contracts/services/hash";
import { InMemoryUserRepository } from "../../mocks/repositories/user";
import { InMemoryAccountRepository } from "../../mocks/repositories/account";
import { InMemoryOrganizationRepository } from "../../mocks/repositories/organization";
import { makeOrganization } from "../../factories/entities/organization";
import { makeUser } from "../../factories/entities/user";
import { makeSystemOperator } from "../../factories/entities/system-operator";
import { User } from "../../../src/domain/entities/user/user";
import { CreateUserUseCase } from "../../../src/app/use-cases/user/create";
import { CreateUserUseCaseError } from "../../../src/app/use-cases/user/create/error";

describe("CreateUserUseCase", () => {
  let userRepo: InMemoryUserRepository;
  let accountRepo: InMemoryAccountRepository;
  let organizationRepo: InMemoryOrganizationRepository;
  let hashService: IHashService;
  let sut: CreateUserUseCase;

  beforeEach(() => {
    userRepo = new InMemoryUserRepository();
    accountRepo = new InMemoryAccountRepository();
    organizationRepo = new InMemoryOrganizationRepository();
    hashService = new HashServiceMock();
    sut = new CreateUserUseCase(userRepo, accountRepo, organizationRepo, hashService);
  });

  it("should not create if organization not found", async () => {
    const response = await sut.execute({
      organization_id: "non-existent",
      name: "John Doe",
      email: "john@test.com",
      password: "123456",
      role: "ADMIN",
    });

    expect(response).toBeInstanceOf(CreateUserUseCaseError);
    expect((response as CreateUserUseCaseError).message).toEqual("Error on create user: Organization not found");
  });

  it("should not create if organization is not active", async () => {
    const org = makeOrganization({ id: "org-1", is_active: false });
    organizationRepo.organizations.push(org);

    const response = await sut.execute({
      organization_id: "org-1",
      name: "John Doe",
      email: "john@test.com",
      password: "123456",
      role: "ADMIN",
    });

    expect(response).toBeInstanceOf(CreateUserUseCaseError);
    expect((response as CreateUserUseCaseError).message).toEqual("Error on create user: Organization is not active");
  });

  it("should not create if email already taken", async () => {
    const org = makeOrganization({ id: "org-1", is_active: true });
    organizationRepo.organizations.push(org);

    accountRepo.system_operators.push(makeSystemOperator({ email: "taken@test.com" }));

    const response = await sut.execute({
      organization_id: "org-1",
      name: "John Doe",
      email: "taken@test.com",
      password: "123456",
      role: "ADMIN",
    });

    expect(response).toBeInstanceOf(CreateUserUseCaseError);
    expect((response as CreateUserUseCaseError).message).toEqual("Error on create user: Email already used");
  });

  it("should create a user", async () => {
    const org = makeOrganization({ id: "org-1", is_active: true });
    organizationRepo.organizations.push(org);

    const response = await sut.execute({
      organization_id: "org-1",
      name: "John Doe",
      email: "john@test.com",
      password: "123456",
      role: "ADMIN",
    });

    expect(response).not.toBeInstanceOf(CreateUserUseCaseError);
    expect((response as any).name).toEqual("John Doe");
    expect((response as any).email).toEqual("john@test.com");
    expect((response as any).organization_id).toEqual("org-1");
  });
});
