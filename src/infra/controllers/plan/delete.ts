import { IControllerResponse } from "../../../contracts/controllers/controller";
import { DeletePlanUseCase } from "../../../app/use-cases/plan/delete";
import { DeletePlanUseCaseInput } from "../../../app/use-cases/plan/delete/input";
import { DeletePlanUseCaseError } from "../../../app/use-cases/plan/delete/error";

export class DeletePlanController {
  constructor(private readonly useCase: DeletePlanUseCase) { }

  async handle(props: DeletePlanUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);

    if (result instanceof DeletePlanUseCaseError) {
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
