import { CreateOrganizationUseCaseError } from "./error";
import { CreateOrganizationUseCaseInput } from "./input";
import { IOrganizationDto } from "../../../../contracts/dtos/organization";
import { Organization } from "../../../../domain/entities/organization/organization";
import { OrganizationMapper } from "../../../../contracts/mappers/organization";
import { IOrganizationRepository } from "../../../../contracts/repositories/organization";
import { IPlanRepository } from "../../../../contracts/repositories/plan";

export class CreateOrganizationUseCase {
  constructor(
    private readonly planRepo: IPlanRepository,
    private readonly organizationRepo: IOrganizationRepository,
  ) { }

  async execute(props: CreateOrganizationUseCaseInput): Promise<IOrganizationDto | CreateOrganizationUseCaseError> {
    try {
      const planExists = await this.planRepo.findById(props.plan_id);
      if (!planExists) {
        return new CreateOrganizationUseCaseError("Plan not found");
      }

      if (!planExists.is_active) {
        return new CreateOrganizationUseCaseError("Plan is not active");
      }

      const emailExists = await this.organizationRepo.findByEmail(props.email);
      if (emailExists) {
        return new CreateOrganizationUseCaseError("Email already taken");
      }

      const entity = new Organization({
        name: props.name,
        email: props.email,
        plan_id: props.plan_id,
        is_active: true,
      });

      await this.organizationRepo.create(entity);
      return OrganizationMapper.toDto(entity);
    } catch {
      return new CreateOrganizationUseCaseError("Error occurred while creating organization");
    }
  }
}
