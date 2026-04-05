import { DeleteExpenseUseCaseInput } from "./input";
import { DeleteExpenseUseCaseError } from "./error";
import { IExpenseRepository } from "../../../../contracts/repositories/expense";

export class DeleteExpenseUseCase {
  constructor(
    private readonly expenseRepo: IExpenseRepository,
  ) { }

  async execute(props: DeleteExpenseUseCaseInput & { organization_id: string }): Promise<undefined | DeleteExpenseUseCaseError> {
    try {
      const entityExist = await this.expenseRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) {
        return new DeleteExpenseUseCaseError("Expense not found");
      }

      await this.expenseRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteExpenseUseCaseError("Error occurred while deleting expense");
    }
  }
}
