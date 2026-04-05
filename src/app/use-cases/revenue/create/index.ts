import { CreateRevenueUseCaseError } from "./error";
import { CreateRevenueUseCaseInput } from "./input";
import { IRevenueDto } from "../../../../contracts/dtos/revenue";
import { Revenue } from "../../../../domain/entities/revenue/revenue";
import { RevenueMapper } from "../../../../contracts/mappers/revenue";
import { IRevenueRepository } from "../../../../contracts/repositories/revenue";
import { ISaleRepository } from "../../../../contracts/repositories/sale";

export class CreateRevenueUseCase {
  constructor(
    private readonly revenueRepo: IRevenueRepository,
    private readonly saleRepo: ISaleRepository,
  ) { }

  async execute(props: CreateRevenueUseCaseInput): Promise<IRevenueDto | CreateRevenueUseCaseError> {
    try {
      const sale = await this.saleRepo.findById(props.sale_id);
      if (!sale || sale.organization_id !== props.organization_id) {
        return new CreateRevenueUseCaseError("Sale not found");
      }

      const entity = new Revenue({
        organization_id: props.organization_id,
        sale_id: props.sale_id,
        value: props.value,
        is_installment: props.is_installment || false,
        billing_date: props.billing_date,
        payment_method: props.payment_method,
      });

      await this.revenueRepo.create(entity);
      return RevenueMapper.toDto(entity);
    } catch {
      return new CreateRevenueUseCaseError("Error occurred while creating revenue");
    }
  }
}
