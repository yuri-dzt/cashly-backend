import { ISale } from "../../../../domain/entities/sale/sale"

export type DeleteSaleUseCaseInput = Pick<ISale, 'id'>
