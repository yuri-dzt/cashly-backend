import { IPermission } from "../../../../domain/entities/permission/permission"

export type DeletePermissionUseCaseInput = Pick<IPermission, 'id'>
