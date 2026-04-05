export interface IRecurringExpenseDto {
  id: string
  organization_id: string
  name: string
  description?: string
  value: number
  due_day: number
  is_active: boolean
  created_at: number
  updated_at?: number
}
