import { DeleteProductUseCaseInput } from "./input";
import { DeleteProductUseCaseError } from "./error";
import { IProductRepository } from "../../../../contracts/repositories/product";

export class DeleteProductUseCase {
  constructor(
    private readonly productRepo: IProductRepository,
  ) { }

  async execute(props: DeleteProductUseCaseInput & { organization_id: string }): Promise<undefined | DeleteProductUseCaseError> {
    try {
      const entityExist = await this.productRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) {
        return new DeleteProductUseCaseError("Product not found");
      }

      await this.productRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteProductUseCaseError("Error occurred while deleting product");
    }
  }
}
