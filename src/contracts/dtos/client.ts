export interface IClientDto {
  id: string
  organization_id: string
  name: string
  email?: string
  document?: string
  created_at: number
  updated_at?: number
}
