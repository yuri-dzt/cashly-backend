import { FinancialStatus } from "../../domain/entities/expense/enum";
import { PaymentMethod } from "../../domain/entities/revenue/enum";

export interface IRevenueDto {
  id: string
  organization_id: string
  sale_id: string
  value: number
  is_installment: boolean
  status: FinancialStatus
  paid_at?: number
  billing_date: number
  payment_method: PaymentMethod
  created_at: number
  updated_at?: number
}
