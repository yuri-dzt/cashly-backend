import { IPlanDto } from "../dtos/plan";
import { Plan } from "../../domain/entities/plan/plan";

export type PersistencePlan = {
  id: string;
  name: string;
  price: bigint;
  is_active: boolean;
  max_users: bigint;
  max_contacts: bigint | null;
  created_at: bigint;
  updated_at: bigint | null;
};

export class PlanMapper {
  static toPersistence(entity: Plan): PersistencePlan {
    return {
      id: entity.id,
      name: entity.name,
      price: BigInt(entity.price),
      is_active: entity.is_active,
      max_users: BigInt(entity.max_users),
      max_contacts: entity.max_contacts ? BigInt(entity.max_contacts) : null,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistencePlan): Plan {

    return new Plan({
      id: persistenceEntity.id,
      name: persistenceEntity.name,
      price: Number(persistenceEntity.price),
      is_active: persistenceEntity.is_active,
      max_users: Number(persistenceEntity.max_users),
      max_contacts: persistenceEntity.max_contacts ? Number(persistenceEntity.max_contacts) : undefined,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined
    });
  }

  static toDto(entityDomain: Plan): IPlanDto {
    return {
      id: entityDomain.id,
      name: entityDomain.name,
      price: entityDomain.price,
      is_active: entityDomain.is_active,
      max_users: entityDomain.max_users,
      max_contacts: entityDomain.max_contacts,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
