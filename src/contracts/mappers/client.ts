import { IClientDto } from "../dtos/client";
import { Client } from "../../domain/entities/client/client";

export type PersistenceClient = {
  id: string;
  organization_id: string;
  name: string;
  email: string | null;
  document: string | null;
  created_at: bigint;
  updated_at: bigint | null;
};

export class ClientMapper {
  static toPersistence(entity: Client): PersistenceClient {
    return {
      id: entity.id,
      organization_id: entity.organization_id,
      name: entity.name,
      email: entity.email || null,
      document: entity.document || null,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceClient): Client {
    return new Client({
      id: persistenceEntity.id,
      organization_id: persistenceEntity.organization_id,
      name: persistenceEntity.name,
      email: persistenceEntity.email || undefined,
      document: persistenceEntity.document || undefined,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Client): IClientDto {
    return {
      id: entityDomain.id,
      organization_id: entityDomain.organization_id,
      name: entityDomain.name,
      email: entityDomain.email,
      document: entityDomain.document,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
