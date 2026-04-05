import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdateRevenueUseCase } from "../../../app/use-cases/revenue/update/index";
import { UpdateRevenueUseCaseInput } from "../../../app/use-cases/revenue/update/input";
import { UpdateRevenueUseCaseError } from "../../../app/use-cases/revenue/update/error";

export class UpdateRevenueController {
  constructor(private readonly useCase: UpdateRevenueUseCase) { }

  async handle(props: UpdateRevenueUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdateRevenueUseCaseError) {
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
