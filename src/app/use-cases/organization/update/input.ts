import { IOrganization } from "../../../../domain/entities/organization/organization"

export type UpdateOrganizationUseCaseInput = Partial<Pick<IOrganization, 'name' | 'email' | 'is_active' | 'plan_id' | 'plan_expires_at'>> & {
  id: string
}
