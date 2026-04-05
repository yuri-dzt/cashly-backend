import { UpdateClientUseCaseInput } from "./input";
import { UpdateClientUseCaseError } from "./error";
import { IClientDto } from "../../../../contracts/dtos/client";
import { ClientMapper } from "../../../../contracts/mappers/client";
import { IClientRepository } from "../../../../contracts/repositories/client";

export class UpdateClientUseCase {
  constructor(
    private readonly clientRepo: IClientRepository,
  ) { }

  async execute(props: UpdateClientUseCaseInput & { organization_id: string }): Promise<IClientDto | UpdateClientUseCaseError> {
    try {
      const entityExist = await this.clientRepo.findById(props.id);
      if (!entityExist || entityExist.organization_id !== props.organization_id) return new UpdateClientUseCaseError("Client not found");

      entityExist.update({
        name: props.name,
        email: props.email,
        document: props.document,
      });

      await this.clientRepo.update(entityExist);
      return ClientMapper.toDto(entityExist);
    } catch {
      return new UpdateClientUseCaseError("Error occurred while updating client");
    }
  }
}
