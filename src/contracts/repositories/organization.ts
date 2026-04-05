import { IRepository } from "."
import { Organization, OrganizationsCollection } from "../../domain/entities/organization/organization"

export interface IOrganizationRepository extends IRepository<Organization> {
  findByEmail: (email: string) => Promise<Organization | undefined>
  getAll: () => Promise<OrganizationsCollection>
}
