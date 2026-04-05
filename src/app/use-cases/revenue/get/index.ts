import { GetRevenuesUseCaseError } from "./error";
import { GetRevenuesUseCaseInput } from "./input";
import { IRevenueDto } from "../../../../contracts/dtos/revenue";
import { RevenueMapper } from "../../../../contracts/mappers/revenue";
import { IRevenueRepository } from "../../../../contracts/repositories/revenue";

export class GetRevenuesUseCase {
  constructor(
    private readonly revenueRepo: IRevenueRepository,
  ) { }

  async execute(props: GetRevenuesUseCaseInput): Promise<IRevenueDto[] | GetRevenuesUseCaseError> {
    try {
      const revenues = await this.revenueRepo.getAllByOrganization(props.organization_id);
      if (!revenues) {
        return []
      }

      return revenues.map(RevenueMapper.toDto)
    } catch {
      return new GetRevenuesUseCaseError("Error occurred while getting revenues");
    }
  }
}
