import { IRepository } from "."
import { User, UsersCollection } from "../../domain/entities/user/user"

export interface IUserRepository extends IRepository<User> {
  findByEmail: (email: string) => Promise<User | undefined>
  getAllByOrganization: (organization_id: string) => Promise<UsersCollection>
}
