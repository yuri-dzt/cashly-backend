import { IControllerResponse } from "../../../contracts/controllers/controller";
import { AssignUserPermissionUseCase } from "../../../app/use-cases/user-permission/assign/index";
import { AssignUserPermissionUseCaseInput } from "../../../app/use-cases/user-permission/assign/input";
import { AssignUserPermissionUseCaseError } from "../../../app/use-cases/user-permission/assign/error";

export class AssignUserPermissionController {
  constructor(private readonly useCase: AssignUserPermissionUseCase) { }

  async handle(props: AssignUserPermissionUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof AssignUserPermissionUseCaseError) {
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
