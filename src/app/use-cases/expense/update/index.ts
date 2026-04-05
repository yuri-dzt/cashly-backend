import { UpdateExpenseUseCaseInput } from "./input";
import { UpdateExpenseUseCaseError } from "./error";
import { IExpenseDto } from "../../../../contracts/dtos/expense";
import { ExpenseMapper } from "../../../../contracts/mappers/expense";
import { IExpenseRepository } from "../../../../contracts/repositories/expense";
import { FinancialStatus } from "../../../../domain/entities/expense/enum";

export class UpdateExpenseUseCase {
  constructor(
    private readonly expenseRepo: IExpenseRepository,
  ) { }

  async execute(props: UpdateExpenseUseCaseInput & { organization_id: string }): Promise<IExpenseDto | UpdateExpenseUseCaseError> {
    try {
      const entityExist = await this.expenseRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) return new UpdateExpenseUseCaseError("Expense not found");

      entityExist.update({
        name: props.name,
        description: props.description,
        value: props.value,
        due_date: props.due_date,
        paid_date: props.paid_date,
        status: props.status as FinancialStatus,
      });

      await this.expenseRepo.update(entityExist);
      return ExpenseMapper.toDto(entityExist);
    } catch {
      return new UpdateExpenseUseCaseError("Error occurred while updating expense");
    }
  }
}
