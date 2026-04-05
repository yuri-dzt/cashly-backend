import { IControllerResponse } from "../../../contracts/controllers/controller";
import { CreatePlanUseCase } from "../../../app/use-cases/plan/create/index";
import { CreatePlanUseCaseInput } from "../../../app/use-cases/plan/create/input";
import { CreatePlanUseCaseError } from "../../../app/use-cases/plan/create/error";

export class CreatePlanController {
  constructor(private readonly useCase: CreatePlanUseCase) { }

  async handle(props: CreatePlanUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof CreatePlanUseCaseError) {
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
