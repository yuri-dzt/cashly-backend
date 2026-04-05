import { GetPermissionsUseCaseError } from "./error";
import { IPermissionDto } from "../../../../contracts/dtos/permission";
import { PermissionMapper } from "../../../../contracts/mappers/permission";
import { IPermissionRepository } from "../../../../contracts/repositories/permission";

export class GetPermissionsUseCase {
  constructor(
    private readonly permissionRepo: IPermissionRepository,
  ) { }

  async execute(): Promise<IPermissionDto[] | GetPermissionsUseCaseError> {
    try {
      const permissions = await this.permissionRepo.getAll();
      if (!permissions) {
        return []
      }

      return permissions.map(PermissionMapper.toDto)
    } catch {
      return new GetPermissionsUseCaseError("Error occurred while getting permissions");
    }
  }
}
