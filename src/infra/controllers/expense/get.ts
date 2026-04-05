import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetExpensesUseCase } from "../../../app/use-cases/expense/get/index";
import { GetExpensesUseCaseInput } from "../../../app/use-cases/expense/get/input";
import { GetExpensesUseCaseError } from "../../../app/use-cases/expense/get/error";

export class GetExpensesController {
  constructor(private readonly useCase: GetExpensesUseCase) { }

  async handle(props: GetExpensesUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof GetExpensesUseCaseError) {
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
