import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeleteOrganizationUseCase } from "../../../app/use-cases/organization/delete";
import { DeleteOrganizationUseCaseInput } from "../../../app/use-cases/organization/delete/input";
import { DeleteOrganizationUseCaseError } from "../../../app/use-cases/organization/delete/error";

export class DeleteOrganizationController {
  constructor(private readonly useCase: DeleteOrganizationUseCase) { }

  async handle(props: DeleteOrganizationUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeleteOrganizationUseCaseError) {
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
