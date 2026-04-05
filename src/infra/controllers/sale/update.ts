import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdateSaleUseCase } from "../../../app/use-cases/sale/update/index";
import { UpdateSaleUseCaseInput } from "../../../app/use-cases/sale/update/input";
import { UpdateSaleUseCaseError } from "../../../app/use-cases/sale/update/error";

export class UpdateSaleController {
  constructor(private readonly useCase: UpdateSaleUseCase) { }

  async handle(props: UpdateSaleUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdateSaleUseCaseError) {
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
