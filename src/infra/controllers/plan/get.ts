import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetPlansUseCase } from "../../../app/use-cases/plan/get";
import { GetPlansUseCaseError } from "../../../app/use-cases/plan/get/error";

export class GetPlansController {
  constructor(private readonly useCase: GetPlansUseCase) { }

  async handle(): Promise<IControllerResponse> {
    const result = await this.useCase.execute();

    if (result instanceof GetPlansUseCaseError) {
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
