import { GetClientsUseCaseError } from "./error";
import { GetClientsUseCaseInput } from "./input";
import { IClientDto } from "../../../../contracts/dtos/client";
import { ClientMapper } from "../../../../contracts/mappers/client";
import { IClientRepository } from "../../../../contracts/repositories/client";

export class GetClientsUseCase {
  constructor(
    private readonly clientRepo: IClientRepository,
  ) { }

  async execute(props: GetClientsUseCaseInput): Promise<IClientDto[] | GetClientsUseCaseError> {
    try {
      const clients = await this.clientRepo.getAllByOrganization(props.organization_id);
      if (!clients) {
        return []
      }

      return clients.map(ClientMapper.toDto)
    } catch {
      return new GetClientsUseCaseError("Error occurred while getting clients");
    }
  }
}
