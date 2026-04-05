import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetRecurringExpensesUseCase } from "../../../app/use-cases/recurring-expense/get/index";
import { GetRecurringExpensesUseCaseInput } from "../../../app/use-cases/recurring-expense/get/input";
import { GetRecurringExpensesUseCaseError } from "../../../app/use-cases/recurring-expense/get/error";

export class GetRecurringExpensesController {
  constructor(private readonly useCase: GetRecurringExpensesUseCase) { }

  async handle(props: GetRecurringExpensesUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof GetRecurringExpensesUseCaseError) {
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
