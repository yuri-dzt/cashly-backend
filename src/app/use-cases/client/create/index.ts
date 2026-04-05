import { CreateClientUseCaseError } from "./error";
import { CreateClientUseCaseInput } from "./input";
import { IClientDto } from "../../../../contracts/dtos/client";
import { Client } from "../../../../domain/entities/client/client";
import { ClientMapper } from "../../../../contracts/mappers/client";
import { IClientRepository } from "../../../../contracts/repositories/client";

export class CreateClientUseCase {
  constructor(
    private readonly clientRepo: IClientRepository,
  ) { }

  async execute(props: CreateClientUseCaseInput): Promise<IClientDto | CreateClientUseCaseError> {
    try {
      const entity = new Client({
        organization_id: props.organization_id,
        name: props.name,
        email: props.email,
        document: props.document,
      });

      await this.clientRepo.create(entity);
      return ClientMapper.toDto(entity);
    } catch {
      return new CreateClientUseCaseError("Error occurred while creating client");
    }
  }
}
