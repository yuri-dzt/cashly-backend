import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetOrganizationsUseCase } from "../../../app/use-cases/organization/get";
import { GetOrganizationsUseCaseError } from "../../../app/use-cases/organization/get/error";

export class GetOrganizationsController {
  constructor(private readonly useCase: GetOrganizationsUseCase) { }

  async handle(): Promise<IControllerResponse> {
    const result = await this.useCase.execute();

    if (result instanceof GetOrganizationsUseCaseError) {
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
