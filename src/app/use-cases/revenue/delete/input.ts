import { IRevenue } from "../../../../domain/entities/revenue/revenue"

export type DeleteRevenueUseCaseInput = Pick<IRevenue, 'id'>
