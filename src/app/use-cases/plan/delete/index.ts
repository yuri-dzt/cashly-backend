import { DeletePlanUseCaseInput } from "./input";
import { DeletePlanUseCaseError } from "./error";
import { IPlanRepository } from "../../../../contracts/repositories/plan";

export class DeletePlanUseCase {
  constructor(
    private readonly planRepo: IPlanRepository,
  ) { }

  async execute(props: DeletePlanUseCaseInput): Promise<undefined | DeletePlanUseCaseError> {
    try {
      const entityExist = await this.planRepo.findById(props.id);
      if (!entityExist) {
        return new DeletePlanUseCaseError("Plan not found");
      }

      await this.planRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeletePlanUseCaseError("Error occurred while deleting plan");
    }
  }
}
