import { DeleteSaleUseCaseInput } from "./input";
import { DeleteSaleUseCaseError } from "./error";
import { ISaleRepository } from "../../../../contracts/repositories/sale";

export class DeleteSaleUseCase {
  constructor(
    private readonly saleRepo: ISaleRepository,
  ) { }

  async execute(props: DeleteSaleUseCaseInput & { organization_id: string }): Promise<undefined | DeleteSaleUseCaseError> {
    try {
      const entityExist = await this.saleRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) {
        return new DeleteSaleUseCaseError("Sale not found");
      }

      await this.saleRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteSaleUseCaseError("Error occurred while deleting sale");
    }
  }
}
