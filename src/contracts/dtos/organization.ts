export interface IOrganizationDto {
  id: string
  plan_id: string
  name: string
  email: string
  is_active: boolean
  email_is_verified: boolean
  plan_started_at: number
  plan_expires_at?: number
  created_at: number
  updated_at?: number
}
