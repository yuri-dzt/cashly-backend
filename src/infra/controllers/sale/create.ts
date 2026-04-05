import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreateSaleUseCase } from "../../../app/use-cases/sale/create/index";
import { CreateSaleUseCaseInput } from "../../../app/use-cases/sale/create/input";
import { CreateSaleUseCaseError } from "../../../app/use-cases/sale/create/error";

export class CreateSaleController {
  constructor(private readonly useCase: CreateSaleUseCase) { }

  async handle(props: CreateSaleUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreateSaleUseCaseError) {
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
