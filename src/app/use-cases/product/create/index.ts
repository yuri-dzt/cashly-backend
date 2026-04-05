import { CreateProductUseCaseError } from "./error";
import { CreateProductUseCaseInput } from "./input";
import { IProductDto } from "../../../../contracts/dtos/product";
import { Product } from "../../../../domain/entities/product/product";
import { ProductMapper } from "../../../../contracts/mappers/product";
import { IProductRepository } from "../../../../contracts/repositories/product";

export class CreateProductUseCase {
  constructor(
    private readonly productRepo: IProductRepository,
  ) { }

  async execute(props: CreateProductUseCaseInput): Promise<IProductDto | CreateProductUseCaseError> {
    try {
      const entity = new Product({
        organization_id: props.organization_id,
        name: props.name,
        description: props.description,
        price: props.price,
      });

      await this.productRepo.create(entity);
      return ProductMapper.toDto(entity);
    } catch {
      return new CreateProductUseCaseError("Error occurred while creating product");
    }
  }
}
