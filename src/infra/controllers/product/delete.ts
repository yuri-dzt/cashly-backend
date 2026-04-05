import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeleteProductUseCase } from "../../../app/use-cases/product/delete/index";
import { DeleteProductUseCaseInput } from "../../../app/use-cases/product/delete/input";
import { DeleteProductUseCaseError } from "../../../app/use-cases/product/delete/error";

export class DeleteProductController {
  constructor(private readonly useCase: DeleteProductUseCase) { }

  async handle(props: DeleteProductUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeleteProductUseCaseError) {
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
