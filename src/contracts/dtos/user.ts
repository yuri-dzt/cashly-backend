import { UserRole } from "../../domain/entities/user/enum";

export interface IUserDto {
  id: string
  organization_id: string
  name: string
  email: string
  role: UserRole
  is_active: boolean
  created_at: number
  updated_at?: number
}
