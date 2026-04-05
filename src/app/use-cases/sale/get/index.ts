import { GetSalesUseCaseError } from "./error";
import { GetSalesUseCaseInput } from "./input";
import { ISaleDto } from "../../../../contracts/dtos/sale";
import { SaleMapper } from "../../../../contracts/mappers/sale";
import { ISaleRepository } from "../../../../contracts/repositories/sale";

export class GetSalesUseCase {
  constructor(
    private readonly saleRepo: ISaleRepository,
  ) { }

  async execute(props: GetSalesUseCaseInput): Promise<ISaleDto[] | GetSalesUseCaseError> {
    try {
      const sales = await this.saleRepo.getAllByOrganization(props.organization_id);
      if (!sales) {
        return []
      }

      return sales.map(SaleMapper.toDto)
    } catch {
      return new GetSalesUseCaseError("Error occurred while getting sales");
    }
  }
}
