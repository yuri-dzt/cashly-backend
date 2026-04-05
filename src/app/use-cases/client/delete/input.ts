import { IClient } from "../../../../domain/entities/client/client"

export type DeleteClientUseCaseInput = Pick<IClient, 'id'>
