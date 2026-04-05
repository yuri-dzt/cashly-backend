import { IUser } from "../../../../domain/entities/user/user"

export type UpdateUserUseCaseInput = Partial<Pick<IUser, 'name' | 'email' | 'password' | 'is_active'> & { role: string }> & {
  id: string
}
