import { Client } from "../../../src/domain/entities/client/client";
import { IClientRepository } from "../../../src/contracts/repositories/client";

export class InMemoryClientRepository implements IClientRepository {
  public clients: Client[] = [];

  async create(entity: Client): Promise<void | Error> {
    this.clients.push(entity);
  }

  async update(entity: Client): Promise<void | Error> {
    const index = this.clients.findIndex(c => c.id === entity.id)
    this.clients[index] = entity;
  }

  async delete(id: string): Promise<void | Error> {
    this.clients = this.clients.filter(c => c.id !== id);
  }

  async findById(id: string): Promise<Client | undefined> {
    return this.clients.find(c => c.id === id);
  }

  async getAllByOrganization(organization_id: string): Promise<Client[]> {
    return this.clients.filter(c => c.organization_id === organization_id);
  }
}
