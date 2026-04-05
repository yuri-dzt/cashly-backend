import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeleteSaleUseCase } from "../../../app/use-cases/sale/delete/index";
import { DeleteSaleUseCaseInput } from "../../../app/use-cases/sale/delete/input";
import { DeleteSaleUseCaseError } from "../../../app/use-cases/sale/delete/error";

export class DeleteSaleController {
  constructor(private readonly useCase: DeleteSaleUseCase) { }

  async handle(props: DeleteSaleUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeleteSaleUseCaseError) {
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
