import { UpdateSaleUseCaseInput } from "./input";
import { UpdateSaleUseCaseError } from "./error";
import { ISaleDto } from "../../../../contracts/dtos/sale";
import { SaleMapper } from "../../../../contracts/mappers/sale";
import { ISaleRepository } from "../../../../contracts/repositories/sale";

export class UpdateSaleUseCase {
  constructor(
    private readonly saleRepo: ISaleRepository,
  ) { }

  async execute(props: UpdateSaleUseCaseInput & { organization_id: string }): Promise<ISaleDto | UpdateSaleUseCaseError> {
    try {
      const entityExist = await this.saleRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) return new UpdateSaleUseCaseError("Sale not found");

      entityExist.update({
        value: props.value,
        description: props.description,
        client_id: props.client_id,
      });

      await this.saleRepo.update(entityExist);
      return SaleMapper.toDto(entityExist);
    } catch {
      return new UpdateSaleUseCaseError("Error occurred while updating sale");
    }
  }
}
