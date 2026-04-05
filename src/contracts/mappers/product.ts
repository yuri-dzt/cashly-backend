import { IProductDto } from "../dtos/product";
import { Product } from "../../domain/entities/product/product";

export type PersistenceProduct = {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  price: bigint;
  is_active: boolean;
  created_at: bigint;
  updated_at: bigint | null;
};

export class ProductMapper {
  static toPersistence(entity: Product): PersistenceProduct {
    return {
      id: entity.id,
      organization_id: entity.organization_id,
      name: entity.name,
      description: entity.description || null,
      price: BigInt(entity.price),
      is_active: entity.is_active,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceProduct): Product {
    return new Product({
      id: persistenceEntity.id,
      organization_id: persistenceEntity.organization_id,
      name: persistenceEntity.name,
      description: persistenceEntity.description || undefined,
      price: Number(persistenceEntity.price),
      is_active: persistenceEntity.is_active,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Product): IProductDto {
    return {
      id: entityDomain.id,
      organization_id: entityDomain.organization_id,
      name: entityDomain.name,
      description: entityDomain.description,
      price: entityDomain.price,
      is_active: entityDomain.is_active,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
