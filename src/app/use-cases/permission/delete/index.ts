import { DeletePermissionUseCaseInput } from "./input";
import { DeletePermissionUseCaseError } from "./error";
import { IPermissionRepository } from "../../../../contracts/repositories/permission";

export class DeletePermissionUseCase {
  constructor(
    private readonly permissionRepo: IPermissionRepository,
  ) { }

  async execute(props: DeletePermissionUseCaseInput): Promise<undefined | DeletePermissionUseCaseError> {
    try {
      const entityExist = await this.permissionRepo.findById(props.id);
      if (!entityExist) {
        return new DeletePermissionUseCaseError("Permission not found");
      }

      await this.permissionRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeletePermissionUseCaseError("Error occurred while deleting permission");
    }
  }
}
