import { IPermission } from "../../../../domain/entities/permission/permission"

export type CreatePermissionUseCaseInput = Pick<IPermission, 'page_id' | 'action'>
