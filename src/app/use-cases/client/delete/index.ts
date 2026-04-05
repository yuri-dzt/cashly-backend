import { DeleteClientUseCaseInput } from "./input";
import { DeleteClientUseCaseError } from "./error";
import { IClientRepository } from "../../../../contracts/repositories/client";

export class DeleteClientUseCase {
  constructor(
    private readonly clientRepo: IClientRepository,
  ) { }

  async execute(props: DeleteClientUseCaseInput & { organization_id: string }): Promise<undefined | DeleteClientUseCaseError> {
    try {
      const entityExist = await this.clientRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) {
        return new DeleteClientUseCaseError("Client not found");
      }

      await this.clientRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeleteClientUseCaseError("Error occurred while deleting client");
    }
  }
}
