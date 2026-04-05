import { describe, beforeEach, it, expect } from "vitest";

import { makeOrganization } from "../../factories/entities/organization";
import { InMemoryOrganizationRepository } from "../../mocks/repositories/organization";
import { DeleteOrganizationUseCase } from "../../../src/app/use-cases/organization/delete";
import { DeleteOrganizationUseCaseError } from "../../../src/app/use-cases/organization/delete/error";

describe("DeleteOrganizationUseCase", () => {
  let organizationRepo: InMemoryOrganizationRepository;
  let sut: DeleteOrganizationUseCase;

  beforeEach(() => {
    organizationRepo = new InMemoryOrganizationRepository();
    sut = new DeleteOrganizationUseCase(organizationRepo);
  });

  it("should not delete if organization not found", async () => {
    const response = await sut.execute({ id: "invalid-id" });
    expect(response).toBeInstanceOf(DeleteOrganizationUseCaseError);
  });

  it("should delete organization", async () => {
    const org = makeOrganization();
    organizationRepo.organizations.push(org);

    const response = await sut.execute({ id: org.id });

    expect(response).toBeUndefined();
    expect(organizationRepo.organizations).toHaveLength(0);
  });
});
