import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetRevenuesUseCase } from "../../../app/use-cases/revenue/get/index";
import { GetRevenuesUseCaseInput } from "../../../app/use-cases/revenue/get/input";
import { GetRevenuesUseCaseError } from "../../../app/use-cases/revenue/get/error";

export class GetRevenuesController {
  constructor(private readonly useCase: GetRevenuesUseCase) { }

  async handle(props: GetRevenuesUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof GetRevenuesUseCaseError) {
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
