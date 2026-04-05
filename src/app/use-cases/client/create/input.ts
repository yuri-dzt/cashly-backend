import { IClient } from "../../../../domain/entities/client/client"

export type CreateClientUseCaseInput = Pick<IClient, 'organization_id' | 'name'> & {
  email?: string
  document?: string
}
