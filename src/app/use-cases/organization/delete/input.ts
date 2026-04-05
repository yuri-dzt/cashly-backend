import { IOrganization } from "../../../../domain/entities/organization/organization"

export type DeleteOrganizationUseCaseInput = Pick<IOrganization, 'id'>
