import { UpdateOrganizationUseCaseInput } from "./input";
import { UpdateOrganizationUseCaseError } from "./error";
import { IOrganizationDto } from "../../../../contracts/dtos/organization";
import { OrganizationMapper } from "../../../../contracts/mappers/organization";
import { IOrganizationRepository } from "../../../../contracts/repositories/organization";

export class UpdateOrganizationUseCase {
  constructor(
    private readonly organizationRepo: IOrganizationRepository,
  ) { }

  async execute(props: UpdateOrganizationUseCaseInput): Promise<IOrganizationDto | UpdateOrganizationUseCaseError> {
    try {
      const entityExist = await this.organizationRepo.findById(props.id);
      if (!entityExist) return new UpdateOrganizationUseCaseError("Organization not found");

      entityExist.update({
        name: props.name,
        email: props.email,
        is_active: props.is_active,
        plan_id: props.plan_id,
        plan_expires_at: props.plan_expires_at,
      });

      await this.organizationRepo.update(entityExist);
      return OrganizationMapper.toDto(entityExist);
    } catch {
      return new UpdateOrganizationUseCaseError("Error occurred while updating organization");
    }
  }
}
