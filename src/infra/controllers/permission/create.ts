import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreatePermissionUseCase } from "../../../app/use-cases/permission/create/index";
import { CreatePermissionUseCaseInput } from "../../../app/use-cases/permission/create/input";
import { CreatePermissionUseCaseError } from "../../../app/use-cases/permission/create/error";

export class CreatePermissionController {
  constructor(private readonly useCase: CreatePermissionUseCase) { }

  async handle(props: CreatePermissionUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreatePermissionUseCaseError) {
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
