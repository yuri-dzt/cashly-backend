import { DeleteRevenueUseCaseInput } from "./input";
import { DeleteRevenueUseCaseError } from "./error";
import { IRevenueRepository } from "../../../../contracts/repositories/revenue";

export class DeleteRevenueUseCase {
  constructor(
    private readonly revenueRepo: IRevenueRepository,
  ) { }

  async execute(props: DeleteRevenueUseCaseInput & { organization_id: string }): Promise<undefined | DeleteRevenueUseCaseError> {
    try {
      const entityExist = await this.revenueRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) {
        return new DeleteRevenueUseCaseError("Revenue not found");
      }

      await this.revenueRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteRevenueUseCaseError("Error occurred while deleting revenue");
    }
  }
}
