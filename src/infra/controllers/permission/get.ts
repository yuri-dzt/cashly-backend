import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetPermissionsUseCase } from "../../../app/use-cases/permission/get/index";
import { GetPermissionsUseCaseError } from "../../../app/use-cases/permission/get/error";

export class GetPermissionsController {
  constructor(private readonly useCase: GetPermissionsUseCase) { }

  async handle(): Promise<IControllerResponse> {
    const result = await this.useCase.execute();

    if (result instanceof GetPermissionsUseCaseError) {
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
