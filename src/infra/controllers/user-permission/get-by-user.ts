import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetUserPermissionsUseCase } from "../../../app/use-cases/user-permission/get-by-user/index";
import { GetUserPermissionsUseCaseInput } from "../../../app/use-cases/user-permission/get-by-user/input";
import { GetUserPermissionsUseCaseError } from "../../../app/use-cases/user-permission/get-by-user/error";

export class GetUserPermissionsController {
  constructor(private readonly useCase: GetUserPermissionsUseCase) { }

  async handle(props: GetUserPermissionsUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof GetUserPermissionsUseCaseError) {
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
