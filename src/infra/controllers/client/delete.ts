import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeleteClientUseCase } from "../../../app/use-cases/client/delete/index";
import { DeleteClientUseCaseInput } from "../../../app/use-cases/client/delete/input";
import { DeleteClientUseCaseError } from "../../../app/use-cases/client/delete/error";

export class DeleteClientController {
  constructor(private readonly useCase: DeleteClientUseCase) { }

  async handle(props: DeleteClientUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeleteClientUseCaseError) {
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
