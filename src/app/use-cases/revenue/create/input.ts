import { IRevenue } from "../../../../domain/entities/revenue/revenue"

export type CreateRevenueUseCaseInput = Pick<IRevenue, 'organization_id' | 'sale_id' | 'value' | 'billing_date' | 'payment_method'> & {
  is_installment?: boolean
}
