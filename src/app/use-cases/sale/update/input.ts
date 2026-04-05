import { ISale } from "../../../../domain/entities/sale/sale"

export type UpdateSaleUseCaseInput = Partial<Pick<ISale, 'value' | 'description' | 'client_id'>> & {
  id: string
}
