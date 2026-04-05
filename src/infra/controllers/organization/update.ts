import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdateOrganizationUseCase } from "../../../app/use-cases/organization/update/index";
import { UpdateOrganizationUseCaseInput } from "../../../app/use-cases/organization/update/input";
import { UpdateOrganizationUseCaseError } from "../../../app/use-cases/organization/update/error";

export class UpdateOrganizationController {
  constructor(private readonly useCase: UpdateOrganizationUseCase) { }

  async handle(props: UpdateOrganizationUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdateOrganizationUseCaseError) {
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
