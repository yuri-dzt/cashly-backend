import { IOrganization } from "../../../../domain/entities/organization/organization"

export type CreateOrganizationUseCaseInput = Pick<IOrganization, 'name' | 'email' | 'plan_id'>
