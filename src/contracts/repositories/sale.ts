import { IRepository } from "."
import { Sale, SalesCollection } from "../../domain/entities/sale/sale"

export interface ISaleRepository extends IRepository<Sale> {
  getAllByOrganization: (organization_id: string) => Promise<SalesCollection>
}
