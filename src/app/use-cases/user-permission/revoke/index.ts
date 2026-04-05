import { RevokeUserPermissionUseCaseInput } from "./input";
import { RevokeUserPermissionUseCaseError } from "./error";
import { IUserPermissionRepository } from "../../../../contracts/repositories/user-permission";
import { IUserRepository } from "../../../../contracts/repositories/user";

export class RevokeUserPermissionUseCase {
  constructor(
    private readonly userPermissionRepo: IUserPermissionRepository,
    private readonly userRepo: IUserRepository,
  ) { }

  async execute(props: RevokeUserPermissionUseCaseInput): Promise<undefined | RevokeUserPermissionUseCaseError> {
    try {
      const entityExist = await this.userPermissionRepo.findById(props.id);
      if (!entityExist) {
        return new RevokeUserPermissionUseCaseError("User permission not found");
      }

      const user = await this.userRepo.findById(entityExist.user_id);
      if (!user || user.organization_id !== props.organization_id) {
        return new RevokeUserPermissionUseCaseError("User not found or does not belong to the organization");
      }

      await this.userPermissionRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new RevokeUserPermissionUseCaseError("Error occurred while revoking user permission");
    }
  }
}
