import { IProduct } from "../../../../domain/entities/product/product"

export type CreateProductUseCaseInput = Pick<IProduct, 'organization_id' | 'name' | 'price'> & {
  description?: string
}
