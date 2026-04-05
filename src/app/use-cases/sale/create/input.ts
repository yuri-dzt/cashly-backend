import { ISale } from "../../../../domain/entities/sale/sale"
import { PaymentMethod } from "../../../../domain/entities/revenue/enum"

export type CreateSaleUseCaseInput = Pick<ISale, 'organization_id' | 'client_id' | 'value'> & {
  description?: string
  payment_method: PaymentMethod
  installments: number
  billing_date: number
  items?: Array<{ product_id: string; quantity: number; unit_price: number }>
}
