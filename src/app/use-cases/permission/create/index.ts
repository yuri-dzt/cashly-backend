import { CreatePermissionUseCaseError } from "./error";
import { CreatePermissionUseCaseInput } from "./input";
import { IPermissionDto } from "../../../../contracts/dtos/permission";
import { Permission } from "../../../../domain/entities/permission/permission";
import { PermissionMapper } from "../../../../contracts/mappers/permission";
import { IPermissionRepository } from "../../../../contracts/repositories/permission";

export class CreatePermissionUseCase {
  constructor(
    private readonly permissionRepo: IPermissionRepository,
  ) { }

  async execute(props: CreatePermissionUseCaseInput): Promise<IPermissionDto | CreatePermissionUseCaseError> {
    try {
      const entity = new Permission({
        page_id: props.page_id,
        action: props.action,
      });

      await this.permissionRepo.create(entity);
      return PermissionMapper.toDto(entity);
    } catch {
      return new CreatePermissionUseCaseError("Error occurred while creating permission");
    }
  }
}
