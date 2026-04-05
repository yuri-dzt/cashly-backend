import { IUser } from "../../../../domain/entities/user/user"

export type DeleteUserUseCaseInput = Pick<IUser, 'id'>
