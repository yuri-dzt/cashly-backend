import { IPermissionDto } from "../dtos/permission";
import { PermissionAction } from "../../domain/entities/permission/enum";
import { Permission } from "../../domain/entities/permission/permission";

export type PersistencePermission = {
  id: string;
  page_id: string;
  action: string;
  created_at: bigint;
  updated_at: bigint | null;
};

export class PermissionMapper {
  static toPersistence(entity: Permission): PersistencePermission {
    return {
      id: entity.id,
      page_id: entity.page_id,
      action: entity.action,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistencePermission): Permission {
    return new Permission({
      id: persistenceEntity.id,
      page_id: persistenceEntity.page_id,
      action: persistenceEntity.action as PermissionAction,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Permission): IPermissionDto {
    return {
      id: entityDomain.id,
      page_id: entityDomain.page_id,
      action: entityDomain.action,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
