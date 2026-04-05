import { GetOrganizationsUseCaseError } from "./error";
import { IOrganizationDto } from "../../../../contracts/dtos/organization";
import { OrganizationMapper } from "../../../../contracts/mappers/organization";
import { IOrganizationRepository } from "../../../../contracts/repositories/organization";

export class GetOrganizationsUseCase {
  constructor(
    private readonly organizationRepo: IOrganizationRepository,
  ) { }

  async execute(): Promise<IOrganizationDto[] | GetOrganizationsUseCaseError> {
    try {
      const organizations = await this.organizationRepo.getAll();
      if (!organizations) {
        return []
      }

      return organizations.map(OrganizationMapper.toDto)
    } catch {
      return new GetOrganizationsUseCaseError("Error occurred while getting organizations");
    }
  }
}
