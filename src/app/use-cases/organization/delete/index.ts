import { DeleteOrganizationUseCaseInput } from "./input";
import { DeleteOrganizationUseCaseError } from "./error";
import { IOrganizationRepository } from "../../../../contracts/repositories/organization";

export class DeleteOrganizationUseCase {
  constructor(
    private readonly organizationRepo: IOrganizationRepository,
  ) { }

  async execute(props: DeleteOrganizationUseCaseInput): Promise<undefined | DeleteOrganizationUseCaseError> {
    try {
      const entityExist = await this.organizationRepo.findById(props.id);
      if (!entityExist) {
        return new DeleteOrganizationUseCaseError("Organization not found");
      }

      await this.organizationRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteOrganizationUseCaseError("Error occurred while deleting organization");
    }
  }
}
