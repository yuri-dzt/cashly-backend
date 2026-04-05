import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreateRecurringExpenseUseCase } from "../../../app/use-cases/recurring-expense/create/index";
import { CreateRecurringExpenseUseCaseInput } from "../../../app/use-cases/recurring-expense/create/input";
import { CreateRecurringExpenseUseCaseError } from "../../../app/use-cases/recurring-expense/create/error";

export class CreateRecurringExpenseController {
  constructor(private readonly useCase: CreateRecurringExpenseUseCase) { }

  async handle(props: CreateRecurringExpenseUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreateRecurringExpenseUseCaseError) {
      return {
        status_code: 400,
        body: {
          message: result.message,
        },
      };
    }

    return {
      status_code: 201,
      body: result,
    };
  }
}
