import { UpdateUserUseCaseInput } from "./input";
import { UpdateUserUseCaseError } from "./error";
import { IHashService } from "../../../../contracts/services/hash";
import { IUserDto } from "../../../../contracts/dtos/user";
import { IAccountRepository } from "../../../../contracts/repositories/account";
import { UserMapper } from "../../../../contracts/mappers/user";
import { UserRole } from "../../../../domain/entities/user/enum";
import { IUserRepository } from "../../../../contracts/repositories/user";

export class UpdateUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly accountRepo: IAccountRepository,
    private readonly hashService: IHashService,
  ) { }

  async execute(props: UpdateUserUseCaseInput & { organization_id: string }): Promise<IUserDto | UpdateUserUseCaseError> {
    try {
      const entityExist = await this.userRepo.findById(props.id);
      if (!entityExist) return new UpdateUserUseCaseError("User not found");
      if (props.organization_id && entityExist.organization_id !== props.organization_id) return new UpdateUserUseCaseError("User not found");

      if (props.email) {
        const emailExist = await this.accountRepo.findByEmail(props.email);
        if (emailExist) return new UpdateUserUseCaseError("Email already used");

        entityExist.update({ email: props.email });
      }

      if (props.name) {
        entityExist.update({ name: props.name });
      }

      if (props.role) {
        entityExist.update({ role: props.role as UserRole });
      }

      if (props.password) {
        const hashedPassword = await this.hashService.hash(props.password);
        entityExist.update({ password: hashedPassword });
      }

      if (props.is_active !== undefined) {
        entityExist.update({ is_active: props.is_active });
      }

      await this.userRepo.update(entityExist);
      return UserMapper.toDto(entityExist);
    } catch {
      return new UpdateUserUseCaseError("Error occurred while updating user");
    }
  }
}
