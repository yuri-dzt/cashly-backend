import { IControllerResponse } from "../../../contracts/controllers/controller";
import { UpdatePlanUseCase } from "../../../app/use-cases/plan/update/index";
import { UpdatePlanUseCaseInput } from "../../../app/use-cases/plan/update/input";
import { UpdatePlanUseCaseError } from "../../../app/use-cases/plan/update/error";

export class UpdatePlanController {
  constructor(private readonly useCase: UpdatePlanUseCase) { }

  async handle(props: UpdatePlanUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof UpdatePlanUseCaseError) {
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
