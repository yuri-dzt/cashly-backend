import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreateProductUseCase } from "../../../app/use-cases/product/create/index";
import { CreateProductUseCaseInput } from "../../../app/use-cases/product/create/input";
import { CreateProductUseCaseError } from "../../../app/use-cases/product/create/error";

export class CreateProductController {
  constructor(private readonly useCase: CreateProductUseCase) { }

  async handle(props: CreateProductUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreateProductUseCaseError) {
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
