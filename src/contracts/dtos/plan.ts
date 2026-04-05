export interface IPlanDto {
  id: string
  name: string
  price: number
  is_active: boolean
  max_users: number
  max_contacts?: number
  created_at: number
  updated_at?: number
}