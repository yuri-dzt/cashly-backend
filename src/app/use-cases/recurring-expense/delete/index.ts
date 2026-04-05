import { DeleteRecurringExpenseUseCaseInput } from "./input";
import { DeleteRecurringExpenseUseCaseError } from "./error";
import { IRecurringExpenseRepository } from "../../../../contracts/repositories/recurring-expense";

export class DeleteRecurringExpenseUseCase {
  constructor(
    private readonly recurringExpenseRepo: IRecurringExpenseRepository,
  ) { }

  async execute(props: DeleteRecurringExpenseUseCaseInput & { organization_id: string }): Promise<undefined | DeleteRecurringExpenseUseCaseError> {
    try {
      const entityExist = await this.recurringExpenseRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) {
        return new DeleteRecurringExpenseUseCaseError("Recurring expense not found");
      }

      await this.recurringExpenseRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteRecurringExpenseUseCaseError("Error occurred while deleting recurring expense");
    }
  }
}
