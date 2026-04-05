import { UpdateRevenueUseCaseInput } from "./input";
import { UpdateRevenueUseCaseError } from "./error";
import { IRevenueDto } from "../../../../contracts/dtos/revenue";
import { RevenueMapper } from "../../../../contracts/mappers/revenue";
import { IRevenueRepository } from "../../../../contracts/repositories/revenue";
import { FinancialStatus } from "../../../../domain/entities/expense/enum";

export class UpdateRevenueUseCase {
  constructor(
    private readonly revenueRepo: IRevenueRepository,
  ) { }

  async execute(props: UpdateRevenueUseCaseInput & { organization_id: string }): Promise<IRevenueDto | UpdateRevenueUseCaseError> {
    try {
      const entityExist = await this.revenueRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) return new UpdateRevenueUseCaseError("Revenue not found");

      entityExist.update({
        value: props.value,
        status: props.status as FinancialStatus,
        paid_at: props.paid_at,
        billing_date: props.billing_date,
        payment_method: props.payment_method,
      });

      await this.revenueRepo.update(entityExist);
      return RevenueMapper.toDto(entityExist);
    } catch {
      return new UpdateRevenueUseCaseError("Error occurred while updating revenue");
    }
  }
}
