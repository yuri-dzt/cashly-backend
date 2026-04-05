import { describe, beforeEach, it, expect, vi } from "vitest";

import { makeOrganization } from "../../factories/entities/organization";
import { InMemoryOrganizationRepository } from "../../mocks/repositories/organization";
import { GetOrganizationsUseCase } from "../../../src/app/use-cases/organization/get";
import { GetOrganizationsUseCaseError } from "../../../src/app/use-cases/organization/get/error";

describe("GetOrganizationsUseCase", () => {
  let organizationRepo: InMemoryOrganizationRepository;
  let sut: GetOrganizationsUseCase;

  beforeEach(() => {
    organizationRepo = new InMemoryOrganizationRepository();
    sut = new GetOrganizationsUseCase(organizationRepo);
  });

  it("should return error when repository throws", async () => {
    vi.spyOn(organizationRepo, "getAll").mockRejectedValueOnce(new Error("Repository error"));
    const response = await sut.execute();
    expect(response).toBeInstanceOf(GetOrganizationsUseCaseError);
  });

  it("should return empty array", async () => {
    const response = await sut.execute();
    expect(response).toHaveLength(0);
  });

  it("should return organizations", async () => {
    organizationRepo.organizations.push(makeOrganization());
    const response = await sut.execute();
    expect(response).toHaveLength(1);
  });
});
