import { GetUsersUseCaseError } from "./error";
import { GetUsersUseCaseInput } from "./input";
import { IUserDto } from "../../../../contracts/dtos/user";
import { UserMapper } from "../../../../contracts/mappers/user";
import { IUserRepository } from "../../../../contracts/repositories/user";

export class GetUsersUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
  ) { }

  async execute(props: GetUsersUseCaseInput): Promise<IUserDto[] | GetUsersUseCaseError> {
    try {
      const users = await this.userRepo.getAllByOrganization(props.organization_id);
      if (!users) {
        return []
      }

      return users.map(UserMapper.toDto)
    } catch {
      return new GetUsersUseCaseError("Error occurred while getting users");
    }
  }
}
