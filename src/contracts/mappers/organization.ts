import { IOrganizationDto } from "../dtos/organization";
import { Organization } from "../../domain/entities/organization/organization";

export type PersistenceOrganization = {
  id: string;
  plan_id: string;
  name: string;
  email: string;
  is_active: boolean;
  email_is_verified: boolean;
  plan_started_at: bigint;
  plan_expires_at: bigint | null;
  created_at: bigint;
  updated_at: bigint | null;
};

export class OrganizationMapper {
  static toPersistence(entity: Organization): PersistenceOrganization {
    return {
      id: entity.id,
      plan_id: entity.plan_id,
      name: entity.name,
      email: entity.email,
      is_active: entity.is_active,
      email_is_verified: entity.email_is_verified,
      plan_started_at: BigInt(entity.plan_started_at),
      plan_expires_at: entity.plan_expires_at ? BigInt(entity.plan_expires_at) : null,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceOrganization): Organization {
    return new Organization({
      id: persistenceEntity.id,
      plan_id: persistenceEntity.plan_id,
      name: persistenceEntity.name,
      email: persistenceEntity.email,
      is_active: persistenceEntity.is_active,
      email_is_verified: persistenceEntity.email_is_verified,
      plan_started_at: Number(persistenceEntity.plan_started_at),
      plan_expires_at: persistenceEntity.plan_expires_at ? Number(persistenceEntity.plan_expires_at) : undefined,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Organization): IOrganizationDto {
    return {
      id: entityDomain.id,
      plan_id: entityDomain.plan_id,
      name: entityDomain.name,
      email: entityDomain.email,
      is_active: entityDomain.is_active,
      email_is_verified: entityDomain.email_is_verified,
      plan_started_at: entityDomain.plan_started_at,
      plan_expires_at: entityDomain.plan_expires_at,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
