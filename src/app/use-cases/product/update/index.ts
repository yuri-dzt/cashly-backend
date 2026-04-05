import { UpdateProductUseCaseInput } from "./input";
import { UpdateProductUseCaseError } from "./error";
import { IProductDto } from "../../../../contracts/dtos/product";
import { ProductMapper } from "../../../../contracts/mappers/product";
import { IProductRepository } from "../../../../contracts/repositories/product";

export class UpdateProductUseCase {
  constructor(
    private readonly productRepo: IProductRepository,
  ) { }

  async execute(props: UpdateProductUseCaseInput & { organization_id: string }): Promise<IProductDto | UpdateProductUseCaseError> {
    try {
      const entityExist = await this.productRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) return new UpdateProductUseCaseError("Product not found");

      entityExist.update({
        name: props.name,
        description: props.description,
        price: props.price,
        is_active: props.is_active,
      });

      await this.productRepo.update(entityExist);
      return ProductMapper.toDto(entityExist);
    } catch {
      return new UpdateProductUseCaseError("Error occurred while updating product");
    }
  }
}
