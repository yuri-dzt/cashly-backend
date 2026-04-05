import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdateRecurringExpenseUseCase } from "../../../app/use-cases/recurring-expense/update/index";
import { UpdateRecurringExpenseUseCaseInput } from "../../../app/use-cases/recurring-expense/update/input";
import { UpdateRecurringExpenseUseCaseError } from "../../../app/use-cases/recurring-expense/update/error";

export class UpdateRecurringExpenseController {
  constructor(private readonly useCase: UpdateRecurringExpenseUseCase) { }

  async handle(props: UpdateRecurringExpenseUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdateRecurringExpenseUseCaseError) {
      return {
        status_code: 400,
        body: {
          message: result.message,
        },
      };
    }

    return {
      status_code: 200,
      body: result,
    };
  }
}
