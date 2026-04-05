import { CreateExpenseUseCaseError } from "./error";
import { CreateExpenseUseCaseInput } from "./input";
import { IExpenseDto } from "../../../../contracts/dtos/expense";
import { Expense } from "../../../../domain/entities/expense/expense";
import { ExpenseMapper } from "../../../../contracts/mappers/expense";
import { IExpenseRepository } from "../../../../contracts/repositories/expense";

export class CreateExpenseUseCase {
  constructor(
    private readonly expenseRepo: IExpenseRepository,
  ) { }

  async execute(props: CreateExpenseUseCaseInput): Promise<IExpenseDto | CreateExpenseUseCaseError> {
    try {
      const entity = new Expense({
        organization_id: props.organization_id,
        name: props.name,
        description: props.description,
        value: props.value,
        due_date: props.due_date,
      });

      await this.expenseRepo.create(entity);
      return ExpenseMapper.toDto(entity);
    } catch {
      return new CreateExpenseUseCaseError("Error occurred while creating expense");
    }
  }
}
