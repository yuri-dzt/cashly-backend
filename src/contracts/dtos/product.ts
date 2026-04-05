export interface IProductDto {
  id: string
  organization_id: string
  name: string
  description?: string
  price: number
  is_active: boolean
  created_at: number
  updated_at?: number
}
