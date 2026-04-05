import { UpdatePlanUseCaseInput } from "./input";
import { UpdatePlanUseCaseError } from "./error";
import { IPlanDto } from "../../../../contracts/dtos/plan";
import { PlanMapper } from "../../../../contracts/mappers/plan";
import { IPlanRepository } from "../../../../contracts/repositories/plan";

export class UpdatePlanUseCase {
  constructor(
    private readonly planRepo: IPlanRepository,
  ) { }

  async execute(props: UpdatePlanUseCaseInput): Promise<IPlanDto | UpdatePlanUseCaseError> {
    try {
      const entityExist = await this.planRepo.findById(props.id);
      if (!entityExist) return new UpdatePlanUseCaseError("Plan not found");

      entityExist.update({
        name: props.name,
        price: props.price,
        max_users: props.max_users,
        max_contacts: props.max_contacts,
        is_active: props.is_active,
      });

      await this.planRepo.update(entityExist);
      return PlanMapper.toDto(entityExist);
    } catch {
      return new UpdatePlanUseCaseError("Error occurred while updating plan");
    }
  }
}
