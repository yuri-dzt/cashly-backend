import { IUser } from "../../../../domain/entities/user/user"

export type CreateUserUseCaseInput = Pick<IUser, 'name' | 'email' | 'password' | 'organization_id'> & { role: string }
