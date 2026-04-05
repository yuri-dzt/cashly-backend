import { GetRecurringExpensesUseCaseError } from "./error";
import { GetRecurringExpensesUseCaseInput } from "./input";
import { IRecurringExpenseDto } from "../../../../contracts/dtos/recurring-expense";
import { RecurringExpenseMapper } from "../../../../contracts/mappers/recurring-expense";
import { IRecurringExpenseRepository } from "../../../../contracts/repositories/recurring-expense";

export class GetRecurringExpensesUseCase {
  constructor(
    private readonly recurringExpenseRepo: IRecurringExpenseRepository,
  ) { }

  async execute(props: GetRecurringExpensesUseCaseInput): Promise<IRecurringExpenseDto[] | GetRecurringExpensesUseCaseError> {
    try {
      const recurringExpenses = await this.recurringExpenseRepo.getAllByOrganization(props.organization_id);
      if (!recurringExpenses) {
        return []
      }

      return recurringExpenses.map(RecurringExpenseMapper.toDto)
    } catch {
      return new GetRecurringExpensesUseCaseError("Error occurred while getting recurring expenses");
    }
  }
}
