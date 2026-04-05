import { GetPlansUseCaseError } from "./error";
import { IPlanDto } from "../../../../contracts/dtos/plan";
import { PlanMapper } from "../../../../contracts/mappers/plan";
import { IPlanRepository } from "../../../../contracts/repositories/plan";

export class GetPlansUseCase {
  constructor(
    private readonly planRepo: IPlanRepository,
  ) { }

  async execute(): Promise<IPlanDto[] | GetPlansUseCaseError> {
    try {
      const plans = await this.planRepo.getAll();
      if (!plans) {
        return []
      }

      return plans.map(PlanMapper.toDto)
    } catch {
      return new GetPlansUseCaseError("Error occurred while getting plans");
    }
  }
}
