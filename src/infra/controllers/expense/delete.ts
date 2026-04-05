import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeleteExpenseUseCase } from "../../../app/use-cases/expense/delete/index";
import { DeleteExpenseUseCaseInput } from "../../../app/use-cases/expense/delete/input";
import { DeleteExpenseUseCaseError } from "../../../app/use-cases/expense/delete/error";

export class DeleteExpenseController {
  constructor(private readonly useCase: DeleteExpenseUseCase) { }

  async handle(props: DeleteExpenseUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeleteExpenseUseCaseError) {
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
