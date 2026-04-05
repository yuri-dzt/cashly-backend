import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeletePageUseCase } from "../../../app/use-cases/page/delete/index";
import { DeletePageUseCaseInput } from "../../../app/use-cases/page/delete/input";
import { DeletePageUseCaseError } from "../../../app/use-cases/page/delete/error";

export class DeletePageController {
  constructor(private readonly useCase: DeletePageUseCase) { }

  async handle(props: DeletePageUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeletePageUseCaseError) {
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
