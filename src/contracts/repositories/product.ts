import { IRepository } from "."
import { Product, ProductsCollection } from "../../domain/entities/product/product"

export interface IProductRepository extends IRepository<Product> {
  getAllByOrganization: (organization_id: string) => Promise<ProductsCollection>
}
