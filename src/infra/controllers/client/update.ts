import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdateClientUseCase } from "../../../app/use-cases/client/update/index";
import { UpdateClientUseCaseInput } from "../../../app/use-cases/client/update/input";
import { UpdateClientUseCaseError } from "../../../app/use-cases/client/update/error";

export class UpdateClientController {
  constructor(private readonly useCase: UpdateClientUseCase) { }

  async handle(props: UpdateClientUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdateClientUseCaseError) {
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
