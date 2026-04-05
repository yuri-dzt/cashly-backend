import { IRevenue } from "../../../../domain/entities/revenue/revenue"

export type UpdateRevenueUseCaseInput = Partial<Pick<IRevenue, 'value' | 'status' | 'paid_at' | 'billing_date' | 'payment_method'>> & {
  id: string
}
