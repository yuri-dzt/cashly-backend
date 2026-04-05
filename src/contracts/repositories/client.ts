import { IRepository } from "."
import { Client, ClientsCollection } from "../../domain/entities/client/client"

export interface IClientRepository extends IRepository<Client> {
  getAllByOrganization: (organization_id: string) => Promise<ClientsCollection>
}
