import { IRepository } from "."
import { Permission, PermissionsCollection } from "../../domain/entities/permission/permission"

export interface IPermissionRepository extends IRepository<Permission> {
  getAll: () => Promise<PermissionsCollection>
  getAllByPageId: (page_id: string) => Promise<PermissionsCollection>
}
