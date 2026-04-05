import { IControllerResponse } from "../../../contracts/controllers/controller";
import { GetPagesUseCase } from "../../../app/use-cases/page/get/index";
import { GetPagesUseCaseError } from "../../../app/use-cases/page/get/error";

export class GetPagesController {
  constructor(private readonly useCase: GetPagesUseCase) { }

  async handle(): Promise<IControllerResponse> {
    const result = await this.useCase.execute();

    if (result instanceof GetPagesUseCaseError) {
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
