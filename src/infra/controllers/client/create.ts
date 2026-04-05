import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreateClientUseCase } from "../../../app/use-cases/client/create/index";
import { CreateClientUseCaseInput } from "../../../app/use-cases/client/create/input";
import { CreateClientUseCaseError } from "../../../app/use-cases/client/create/error";

export class CreateClientController {
  constructor(private readonly useCase: CreateClientUseCase) { }

  async handle(props: CreateClientUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreateClientUseCaseError) {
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
