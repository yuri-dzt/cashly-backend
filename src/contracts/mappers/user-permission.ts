import { IUserPermissionDto } from "../dtos/user-permission";
import { UserPermission } from "../../domain/entities/user-permission/user-permission";

export type PersistenceUserPermission = {
  id: string;
  user_id: string;
  permission_id: string;
  created_at: bigint;
  updated_at: bigint | null;
};

export class UserPermissionMapper {
  static toPersistence(entity: UserPermission): PersistenceUserPermission {
    return {
      id: entity.id,
      user_id: entity.user_id,
      permission_id: entity.permission_id,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceUserPermission): UserPermission {
    return new UserPermission({
      id: persistenceEntity.id,
      user_id: persistenceEntity.user_id,
      permission_id: persistenceEntity.permission_id,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: UserPermission): IUserPermissionDto {
    return {
      id: entityDomain.id,
      user_id: entityDomain.user_id,
      permission_id: entityDomain.permission_id,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
