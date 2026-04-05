import { IControllerResponse } from "../../../contracts/controllers/controller";
import { RegisterUseCase } from "../../../app/use-cases/auth/register/index";
import { RegisterUseCaseInput } from "../../../app/use-cases/auth/register/input";
import { RegisterUseCaseError } from "../../../app/use-cases/auth/register/error";

export class RegisterController {
  constructor(private readonly useCase: RegisterUseCase) {}

  async handle(props: RegisterUseCaseInput): Promise<IControllerResponse> {
    const result = await this.useCase.execute(props);
    if (result instanceof RegisterUseCaseError) {
      return { status_code: 400, body: { message: result.message } };
    }
    return { status_code: 201, body: result };
  }
}
