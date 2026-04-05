import { GetProductsUseCaseError } from "./error";
import { GetProductsUseCaseInput } from "./input";
import { IProductDto } from "../../../../contracts/dtos/product";
import { ProductMapper } from "../../../../contracts/mappers/product";
import { IProductRepository } from "../../../../contracts/repositories/product";

export class GetProductsUseCase {
  constructor(
    private readonly productRepo: IProductRepository,
  ) { }

  async execute(props: GetProductsUseCaseInput): Promise<IProductDto[] | GetProductsUseCaseError> {
    try {
      const products = await this.productRepo.getAllByOrganization(props.organization_id);
      if (!products) {
        return []
      }

      return products.map(ProductMapper.toDto)
    } catch {
      return new GetProductsUseCaseError("Error occurred while getting products");
    }
  }
}
