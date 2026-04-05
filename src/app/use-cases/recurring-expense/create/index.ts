import { CreateRecurringExpenseUseCaseError } from "./error";
import { CreateRecurringExpenseUseCaseInput } from "./input";
import { IRecurringExpenseDto } from "../../../../contracts/dtos/recurring-expense";
import { RecurringExpense } from "../../../../domain/entities/recurring-expense/recurring-expense";
import { RecurringExpenseMapper } from "../../../../contracts/mappers/recurring-expense";
import { IRecurringExpenseRepository } from "../../../../contracts/repositories/recurring-expense";

export class CreateRecurringExpenseUseCase {
  constructor(
    private readonly recurringExpenseRepo: IRecurringExpenseRepository,
  ) { }

  async execute(props: CreateRecurringExpenseUseCaseInput): Promise<IRecurringExpenseDto | CreateRecurringExpenseUseCaseError> {
    try {
      const entity = new RecurringExpense({
        organization_id: props.organization_id,
        name: props.name,
        description: props.description,
        value: props.value,
        due_day: props.due_day,
        is_active: true,
      });

      await this.recurringExpenseRepo.create(entity);
      return RecurringExpenseMapper.toDto(entity);
    } catch {
      return new CreateRecurringExpenseUseCaseError("Error occurred while creating recurring expense");
    }
  }
}
