import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetSalesUseCase } from "../../../app/use-cases/sale/get/index";
import { GetSalesUseCaseInput } from "../../../app/use-cases/sale/get/input";
import { GetSalesUseCaseError } from "../../../app/use-cases/sale/get/error";

export class GetSalesController {
  constructor(private readonly useCase: GetSalesUseCase) { }

  async handle(props: GetSalesUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof GetSalesUseCaseError) {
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
