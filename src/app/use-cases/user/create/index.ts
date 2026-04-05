import { CreateUserUseCaseError } from "./error";
import { CreateUserUseCaseInput } from "./input";
import { IHashService } from "../../../../contracts/services/hash";
import { IUserDto } from "../../../../contracts/dtos/user";
import { IAccountRepository } from "../../../../contracts/repositories/account";
import { IOrganizationRepository } from "../../../../contracts/repositories/organization";
import { UserMapper } from "../../../../contracts/mappers/user";
import { UserRole } from "../../../../domain/entities/user/enum";
import { User } from "../../../../domain/entities/user/user";
import { IUserRepository } from "../../../../contracts/repositories/user";

export class CreateUserUseCase {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly accountRepo: IAccountRepository,
    private readonly organizationRepo: IOrganizationRepository,
    private readonly hashService: IHashService,
  ) { }

  async execute(props: CreateUserUseCaseInput): Promise<IUserDto | CreateUserUseCaseError> {
    try {
      const organizationExists = await this.organizationRepo.findById(props.organization_id);
      if (!organizationExists) return new CreateUserUseCaseError("Organization not found");

      if (!organizationExists.is_active) return new CreateUserUseCaseError("Organization is not active");

      const emailExist = await this.accountRepo.findByEmail(props.email);
      if (emailExist) return new CreateUserUseCaseError("Email already used");

      const hashedPassword = await this.hashService.hash(props.password);

      const entity = new User({
        name: props.name,
        email: props.email,
        password: hashedPassword,
        organization_id: props.organization_id,
        role: props.role as UserRole,
        is_active: true,
      });

      await this.userRepo.create(entity);
      return UserMapper.toDto(entity);
    } catch {
      return new CreateUserUseCaseError("Error occurred while creating user");
    }
  }
}
