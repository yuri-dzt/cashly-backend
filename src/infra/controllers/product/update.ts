import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdateProductUseCase } from "../../../app/use-cases/product/update/index";
import { UpdateProductUseCaseInput } from "../../../app/use-cases/product/update/input";
import { UpdateProductUseCaseError } from "../../../app/use-cases/product/update/error";

export class UpdateProductController {
  constructor(private readonly useCase: UpdateProductUseCase) { }

  async handle(props: UpdateProductUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdateProductUseCaseError) {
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
