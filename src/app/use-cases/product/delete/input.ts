import { IProduct } from "../../../../domain/entities/product/product"

export type DeleteProductUseCaseInput = Pick<IProduct, 'id'>
