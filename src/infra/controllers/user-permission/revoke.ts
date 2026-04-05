import { IControllerResponse } from "../../../contracts/controllers/controller";
import { RevokeUserPermissionUseCase } from "../../../app/use-cases/user-permission/revoke/index";
import { RevokeUserPermissionUseCaseInput } from "../../../app/use-cases/user-permission/revoke/input";
import { RevokeUserPermissionUseCaseError } from "../../../app/use-cases/user-permission/revoke/error";

export class RevokeUserPermissionController {
  constructor(private readonly useCase: RevokeUserPermissionUseCase) { }

  async handle(props: RevokeUserPermissionUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof RevokeUserPermissionUseCaseError) {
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
