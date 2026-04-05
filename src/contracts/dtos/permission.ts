import { PermissionAction } from "../../domain/entities/permission/enum"

export interface IPermissionDto {
  id: string
  page_id: string
  action: PermissionAction
  created_at: number
  updated_at?: number
}
