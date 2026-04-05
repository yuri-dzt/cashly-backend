import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreateOrganizationUseCase } from "../../../app/use-cases/organization/create/index";
import { CreateOrganizationUseCaseInput } from "../../../app/use-cases/organization/create/input";
import { CreateOrganizationUseCaseError } from "../../../app/use-cases/organization/create/error";

export class CreateOrganizationController {
  constructor(private readonly useCase: CreateOrganizationUseCase) { }

  async handle(props: CreateOrganizationUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);
    if (result instanceof CreateOrganizationUseCaseError) {
      return { status_code: 400, body: { message: result.message } };
    }
    return { status_code: 201, body: result };
  }
}
