import { GetUserPermissionsUseCaseError } from "./error";
import { GetUserPermissionsUseCaseInput } from "./input";
import { IUserPermissionDto } from "../../../../contracts/dtos/user-permission";
import { UserPermissionMapper } from "../../../../contracts/mappers/user-permission";
import { IUserPermissionRepository } from "../../../../contracts/repositories/user-permission";
import { IUserRepository } from "../../../../contracts/repositories/user";

export class GetUserPermissionsUseCase {
  constructor(
    private readonly userPermissionRepo: IUserPermissionRepository,
    private readonly userRepo: IUserRepository,
  ) { }

  async execute(props: GetUserPermissionsUseCaseInput): Promise<IUserPermissionDto[] | GetUserPermissionsUseCaseError> {
    try {
      const user = await this.userRepo.findById(props.user_id);
      if (!user || user.organization_id !== props.organization_id) {
        return new GetUserPermissionsUseCaseError("User not found or does not belong to the organization");
      }

      const userPermissions = await this.userPermissionRepo.getAllByUserId(props.user_id);
      if (!userPermissions) {
        return []
      }

      return userPermissions.map(UserPermissionMapper.toDto)
    } catch {
      return new GetUserPermissionsUseCaseError("Error occurred while getting user permissions");
    }
  }
}
