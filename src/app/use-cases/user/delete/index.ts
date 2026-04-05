import { DeleteUserUseCaseInput } from "./input";
import { DeleteUserUseCaseError } from "./error";
import { IUserRepository } from "../../../../contracts/repositories/user";

export class DeleteUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
  ) { }

  async execute(props: DeleteUserUseCaseInput & { organization_id: string }): Promise<undefined | DeleteUserUseCaseError> {
    try {
      const entityExist = await this.userRepo.findById(props.id);
      if (!entityExist) {
        return new DeleteUserUseCaseError("User not found");
      }
      if (props.organization_id && entityExist.organization_id !== props.organization_id) {
        return new DeleteUserUseCaseError("User not found");
      }

      await this.userRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteUserUseCaseError("Error occurred while deleting user");
    }
  }
}
