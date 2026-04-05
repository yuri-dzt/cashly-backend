import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetClientsUseCase } from "../../../app/use-cases/client/get/index";
import { GetClientsUseCaseInput } from "../../../app/use-cases/client/get/input";
import { GetClientsUseCaseError } from "../../../app/use-cases/client/get/error";

export class GetClientsController {
  constructor(private readonly useCase: GetClientsUseCase) { }

  async handle(props: GetClientsUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof GetClientsUseCaseError) {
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
