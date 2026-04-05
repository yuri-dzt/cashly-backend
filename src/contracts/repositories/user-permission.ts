import { IRepository } from "."
import { UserPermission, UserPermissionsCollection } from "../../domain/entities/user-permission/user-permission"

export interface IUserPermissionRepository extends IRepository<UserPermission> {
  getAllByUserId: (user_id: string) => Promise<UserPermissionsCollection>
}
