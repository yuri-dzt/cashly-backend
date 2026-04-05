import { CreatePlanUseCaseError } from "./error";
import { CreatePlanUseCaseInput } from "./input";
import { IPlanDto } from "../../../../contracts/dtos/plan";
import { Plan } from "../../../../domain/entities/plan/plan";
import { PlanMapper } from "../../../../contracts/mappers/plan";
import { IPlanRepository } from "../../../../contracts/repositories/plan";
import { SystemOperatorRole } from "../../../../domain/entities/system-operator/enum";
import { ISystemOperatorRepository } from "../../../../contracts/repositories/system-operator";

export class CreatePlanUseCase {
  constructor(
    private readonly planRepo: IPlanRepository,
    private readonly systemOperatorRepo: ISystemOperatorRepository,
  ) { }

  async execute(props: CreatePlanUseCaseInput): Promise<IPlanDto | CreatePlanUseCaseError> {
    try {
      const systemOperatorExists = await this.systemOperatorRepo.findById(props.system_operator_id);
      if (!systemOperatorExists) {
        return new CreatePlanUseCaseError("System operator not found");
      }

      if (systemOperatorExists.role !== SystemOperatorRole.SUPER_ADMIN) {
        return new CreatePlanUseCaseError("System operator does not have permission to create plan");
      }

      const entity = new Plan({
        name: props.name,
        price: props.price,
        max_users: props.max_users,
        max_contacts: props.max_contacts,
        is_active: true
      });

      await this.planRepo.create(entity);
      return PlanMapper.toDto(entity);
    } catch {
      return new CreatePlanUseCaseError("Error occurred while creating plan");
    }
  }
}
