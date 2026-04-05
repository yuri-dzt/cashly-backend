import { IRepository } from "."
import { Revenue, RevenuesCollection } from "../../domain/entities/revenue/revenue"

export interface IRevenueRepository extends IRepository<Revenue> {
  getAllByOrganization: (organization_id: string) => Promise<RevenuesCollection>
  getAllBySale: (sale_id: string) => Promise<RevenuesCollection>
}
