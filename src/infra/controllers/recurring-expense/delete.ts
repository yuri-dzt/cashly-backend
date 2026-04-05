import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeleteRecurringExpenseUseCase } from "../../../app/use-cases/recurring-expense/delete/index";
import { DeleteRecurringExpenseUseCaseInput } from "../../../app/use-cases/recurring-expense/delete/input";
import { DeleteRecurringExpenseUseCaseError } from "../../../app/use-cases/recurring-expense/delete/error";

export class DeleteRecurringExpenseController {
  constructor(private readonly useCase: DeleteRecurringExpenseUseCase) { }

  async handle(props: DeleteRecurringExpenseUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeleteRecurringExpenseUseCaseError) {
      return {
        status_code: 400,
        body: {
          message: result.message,
        },
      };
    }

    return {
      status_code: 204,
    };
  }
}
