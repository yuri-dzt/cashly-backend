import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdateExpenseUseCase } from "../../../app/use-cases/expense/update/index";
import { UpdateExpenseUseCaseInput } from "../../../app/use-cases/expense/update/input";
import { UpdateExpenseUseCaseError } from "../../../app/use-cases/expense/update/error";

export class UpdateExpenseController {
  constructor(private readonly useCase: UpdateExpenseUseCase) { }

  async handle(props: UpdateExpenseUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdateExpenseUseCaseError) {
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
