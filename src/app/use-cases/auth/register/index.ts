import { RegisterUseCaseError } from "./error";
import { RegisterUseCaseInput } from "./input";
import { UserRole } from "../../../../domain/entities/user/enum";
import { User } from "../../../../domain/entities/user/user";
import { Organization } from "../../../../domain/entities/organization/organization";
import { OrganizationMapper } from "../../../../contracts/mappers/organization";
import { UserMapper } from "../../../../contracts/mappers/user";
import { IOrganizationRepository } from "../../../../contracts/repositories/organization";
import { IUserRepository } from "../../../../contracts/repositories/user";
import { IPlanRepository } from "../../../../contracts/repositories/plan";
import { IHashService } from "../../../../contracts/services/hash";
import { prisma } from "../../../../shared/prisma/client";

export class RegisterUseCase {
  constructor(
    private readonly planRepo: IPlanRepository,
    private readonly organizationRepo: IOrganizationRepository,
    private readonly userRepo: IUserRepository,
    private readonly hashService: IHashService,
  ) {}

  async execute(props: RegisterUseCaseInput) {
    try {
      const plan = await this.planRepo.findById(props.plan_id);
      if (!plan) {
        return new RegisterUseCaseError("Plan not found");
      }

      if (!plan.is_active) {
        return new RegisterUseCaseError("Plan is not active");
      }

      const emailExists = await this.organizationRepo.findByEmail(props.email);
      if (emailExists) {
        return new RegisterUseCaseError("Email already taken");
      }

      const userEmailExists = await this.userRepo.findByEmail(props.email);
      if (userEmailExists) {
        return new RegisterUseCaseError("Email already taken");
      }

      const now = new Date();
      const expiresAt = new Date(now);
      expiresAt.setMonth(expiresAt.getMonth() + 1);

      const organization = new Organization({
        name: props.organization_name,
        email: props.email,
        plan_id: props.plan_id,
        is_active: true,
        plan_started_at: now.getTime(),
        plan_expires_at: expiresAt.getTime(),
      });

      const hashedPassword = await this.hashService.hash(props.password);

      const user = new User({
        organization_id: organization.id,
        name: props.user_name,
        email: props.email,
        password: hashedPassword,
        role: UserRole.ADMIN,
        is_active: true,
      });

      await prisma.$transaction(async (tx) => {
        await tx.organization.create({ data: OrganizationMapper.toPersistence(organization) });
        await tx.user.create({ data: UserMapper.toPersistence(user) });
      });

      return {
        organization: OrganizationMapper.toDto(organization),
        user: UserMapper.toDto(user),
      };
    } catch {
      return new RegisterUseCaseError("Error occurred while registering");
    }
  }
}
