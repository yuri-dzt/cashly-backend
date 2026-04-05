import { UpdateRecurringExpenseUseCaseInput } from "./input";
import { UpdateRecurringExpenseUseCaseError } from "./error";
import { IRecurringExpenseDto } from "../../../../contracts/dtos/recurring-expense";
import { RecurringExpenseMapper } from "../../../../contracts/mappers/recurring-expense";
import { IRecurringExpenseRepository } from "../../../../contracts/repositories/recurring-expense";

export class UpdateRecurringExpenseUseCase {
  constructor(
    private readonly recurringExpenseRepo: IRecurringExpenseRepository,
  ) { }

  async execute(props: UpdateRecurringExpenseUseCaseInput & { organization_id: string }): Promise<IRecurringExpenseDto | UpdateRecurringExpenseUseCaseError> {
    try {
      const entityExist = await this.recurringExpenseRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) return new UpdateRecurringExpenseUseCaseError("Recurring expense not found");

      entityExist.update({
        name: props.name,
        description: props.description,
        value: props.value,
        due_day: props.due_day,
        is_active: props.is_active,
      });

      await this.recurringExpenseRepo.update(entityExist);
      return RecurringExpenseMapper.toDto(entityExist);
    } catch {
      return new UpdateRecurringExpenseUseCaseError("Error occurred while updating recurring expense");
    }
  }
}
