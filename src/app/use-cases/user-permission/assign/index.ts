import { AssignUserPermissionUseCaseError } from "./error";
import { AssignUserPermissionUseCaseInput } from "./input";
import { IUserPermissionDto } from "../../../../contracts/dtos/user-permission";
import { UserPermission } from "../../../../domain/entities/user-permission/user-permission";
import { UserPermissionMapper } from "../../../../contracts/mappers/user-permission";
import { IUserPermissionRepository } from "../../../../contracts/repositories/user-permission";
import { IUserRepository } from "../../../../contracts/repositories/user";

export class AssignUserPermissionUseCase {
  constructor(
    private readonly userPermissionRepo: IUserPermissionRepository,
    private readonly userRepo: IUserRepository,
  ) { }

  async execute(props: AssignUserPermissionUseCaseInput): Promise<IUserPermissionDto | AssignUserPermissionUseCaseError> {
    try {
      const user = await this.userRepo.findById(props.user_id);
      if (!user || user.organization_id !== props.organization_id) {
        return new AssignUserPermissionUseCaseError("User not found or does not belong to the organization");
      }

      const entity = new UserPermission({
        user_id: props.user_id,
        permission_id: props.permission_id,
      });

      await this.userPermissionRepo.create(entity);
      return UserPermissionMapper.toDto(entity);
    } catch {
      return new AssignUserPermissionUseCaseError("Error occurred while assigning user permission");
    }
  }
}
