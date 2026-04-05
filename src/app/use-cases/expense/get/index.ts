import { GetExpensesUseCaseError } from "./error";
import { GetExpensesUseCaseInput } from "./input";
import { IExpenseDto } from "../../../../contracts/dtos/expense";
import { ExpenseMapper } from "../../../../contracts/mappers/expense";
import { IExpenseRepository } from "../../../../contracts/repositories/expense";

export class GetExpensesUseCase {
  constructor(
    private readonly expenseRepo: IExpenseRepository,
  ) { }

  async execute(props: GetExpensesUseCaseInput): Promise<IExpenseDto[] | GetExpensesUseCaseError> {
    try {
      const expenses = await this.expenseRepo.getAllByOrganization(props.organization_id);
      if (!expenses) {
        return []
      }

      return expenses.map(ExpenseMapper.toDto)
    } catch {
      return new GetExpensesUseCaseError("Error occurred while getting expenses");
    }
  }
}
