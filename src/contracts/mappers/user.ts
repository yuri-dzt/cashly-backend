import { IUserDto } from "../dtos/user";
import { UserRole } from "../../domain/entities/user/enum";
import { User } from "../../domain/entities/user/user";

export type PersistenceUser = {
  id: string;
  organization_id: string;
  name: string;
  email: string;
  password: string;
  is_active: boolean;
  role: string;
  created_at: bigint;
  updated_at: bigint | null;
};

export class UserMapper {
  static toPersistence(entity: User): PersistenceUser {
    return {
      id: entity.id,
      organization_id: entity.organization_id,
      name: entity.name,
      email: entity.email,
      password: entity.password,
      is_active: entity.is_active,
      role: entity.role.toUpperCase(),
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceUser): User {
    return new User({
      id: persistenceEntity.id,
      organization_id: persistenceEntity.organization_id,
      name: persistenceEntity.name,
      email: persistenceEntity.email,
      password: persistenceEntity.password,
      is_active: persistenceEntity.is_active,
      role: persistenceEntity.role.toUpperCase() as UserRole,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: User): IUserDto {
    return {
      id: entityDomain.id,
      organization_id: entityDomain.organization_id,
      name: entityDomain.name,
      email: entityDomain.email,
      role: entityDomain.role,
      is_active: entityDomain.is_active,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
