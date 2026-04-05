import { ISaleDto } from "../dtos/sale";
import { Sale } from "../../domain/entities/sale/sale";

export type PersistenceSale = {
  id: string;
  organization_id: string;
  client_id: string;
  value: bigint;
  description: string | null;
  created_at: bigint;
  updated_at: bigint | null;
};

export class SaleMapper {
  static toPersistence(entity: Sale): PersistenceSale {
    return {
      id: entity.id,
      organization_id: entity.organization_id,
      client_id: entity.client_id,
      value: BigInt(entity.value),
      description: entity.description || null,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceSale): Sale {
    return new Sale({
      id: persistenceEntity.id,
      organization_id: persistenceEntity.organization_id,
      client_id: persistenceEntity.client_id,
      value: Number(persistenceEntity.value),
      description: persistenceEntity.description || undefined,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Sale): ISaleDto {
    return {
      id: entityDomain.id,
      organization_id: entityDomain.organization_id,
      client_id: entityDomain.client_id,
      value: entityDomain.value,
      description: entityDomain.description,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
