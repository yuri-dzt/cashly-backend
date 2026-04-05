import { IProduct } from "../../../../domain/entities/product/product"

export type UpdateProductUseCaseInput = Partial<Pick<IProduct, 'name' | 'description' | 'price' | 'is_active'>> & {
  id: string
}
