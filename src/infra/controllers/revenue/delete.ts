import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeleteRevenueUseCase } from "../../../app/use-cases/revenue/delete/index";
import { DeleteRevenueUseCaseInput } from "../../../app/use-cases/revenue/delete/input";
import { DeleteRevenueUseCaseError } from "../../../app/use-cases/revenue/delete/error";

export class DeleteRevenueController {
  constructor(private readonly useCase: DeleteRevenueUseCase) { }

  async handle(props: DeleteRevenueUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeleteRevenueUseCaseError) {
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
