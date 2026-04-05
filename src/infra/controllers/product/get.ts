import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetProductsUseCase } from "../../../app/use-cases/product/get/index";
import { GetProductsUseCaseInput } from "../../../app/use-cases/product/get/input";
import { GetProductsUseCaseError } from "../../../app/use-cases/product/get/error";

export class GetProductsController {
  constructor(private readonly useCase: GetProductsUseCase) { }

  async handle(props: GetProductsUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof GetProductsUseCaseError) {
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
