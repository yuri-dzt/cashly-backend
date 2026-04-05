import { IClient } from "../../../../domain/entities/client/client"

export type UpdateClientUseCaseInput = Partial<Pick<IClient, 'name' | 'email' | 'document'>> & {
  id: string
}
