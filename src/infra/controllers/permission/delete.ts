import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeletePermissionUseCase } from "../../../app/use-cases/permission/delete/index";
import { DeletePermissionUseCaseInput } from "../../../app/use-cases/permission/delete/input";
import { DeletePermissionUseCaseError } from "../../../app/use-cases/permission/delete/error";

export class DeletePermissionController {
  constructor(private readonly useCase: DeletePermissionUseCase) { }

  async handle(props: DeletePermissionUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeletePermissionUseCaseError) {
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
