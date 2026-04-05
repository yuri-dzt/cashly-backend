import { describe, beforeEach, it, expect } from "vitest";

import { makeOrganization } from "../../factories/entities/organization";
import { InMemoryOrganizationRepository } from "../../mocks/repositories/organization";
import { UpdateOrganizationUseCase } from "../../../src/app/use-cases/organization/update";
import { UpdateOrganizationUseCaseError } from "../../../src/app/use-cases/organization/update/error";

describe("UpdateOrganizationUseCase", () => {
  let organizationRepo: InMemoryOrganizationRepository;
  let sut: UpdateOrganizationUseCase;

  beforeEach(() => {
    organizationRepo = new InMemoryOrganizationRepository();
    sut = new UpdateOrganizationUseCase(organizationRepo);
  });

  it("should not update if organization not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });
    expect(response).toBeInstanceOf(UpdateOrganizationUseCaseError);
  });

  it("should update organization", async () => {
    const org = makeOrganization();
    organizationRepo.organizations.push(org);

    const response = await sut.execute({ id: org.id, name: "Updated Name" });

    expect(response).not.toBeInstanceOf(UpdateOrganizationUseCaseError);
    expect(organizationRepo.organizations[0].name).toEqual("Updated Name");
  });
});
