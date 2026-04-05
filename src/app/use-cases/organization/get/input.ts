import { IOrganization } from "../../../../domain/entities/organization/organization"

export type GetOrganizationsUseCaseInput = Pick<Partial<IOrganization>, 'id' | 'name' | 'is_active'>
