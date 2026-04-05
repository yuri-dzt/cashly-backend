import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreateRevenueUseCase } from "../../../app/use-cases/revenue/create/index";
import { CreateRevenueUseCaseInput } from "../../../app/use-cases/revenue/create/input";
import { CreateRevenueUseCaseError } from "../../../app/use-cases/revenue/create/error";

export class CreateRevenueController {
  constructor(private readonly useCase: CreateRevenueUseCase) { }

  async handle(props: CreateRevenueUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreateRevenueUseCaseError) {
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
