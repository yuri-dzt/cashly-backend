import { FinancialStatus } from "../../domain/entities/expense/enum";

export interface IExpenseDto {
  id: string
  organization_id: string
  name: string
  description?: string
  value: number
  due_date: number
  paid_date?: number
  status: FinancialStatus
  created_at: number
  updated_at?: number
}
