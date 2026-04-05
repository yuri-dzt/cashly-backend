import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreatePageUseCase } from "../../../app/use-cases/page/create/index";
import { CreatePageUseCaseInput } from "../../../app/use-cases/page/create/input";
import { CreatePageUseCaseError } from "../../../app/use-cases/page/create/error";

export class CreatePageController {
  constructor(private readonly useCase: CreatePageUseCase) { }

  async handle(props: CreatePageUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreatePageUseCaseError) {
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
