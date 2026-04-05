import { Organization } from "../../../src/domain/entities/organization/organization";
import { IOrganizationRepository } from "../../../src/contracts/repositories/organization";

export class InMemoryOrganizationRepository implements IOrganizationRepository {
  public organizations: Organization[] = [];

  async create(entity: Organization): Promise<void | Error> {
    this.organizations.push(entity);
  }

  async update(entity: Organization): Promise<void | Error> {
    const index = this.organizations.findIndex(c => c.id === entity.id)
    this.organizations[index] = entity;
  }

  async delete(id: string): Promise<void | Error> {
    this.organizations = this.organizations.filter(c => c.id !== id);
  }

  async findById(id: string): Promise<Organization | undefined> {
    return this.organizations.find(c => c.id === id);
  }

  async findByEmail(email: string): Promise<Organization | undefined> {
    return this.organizations.find(c => c.email === email);
  }

  async getAll(): Promise<Organization[]> {
    return this.organizations;
  }
}
