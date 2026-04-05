import { IPageDto } from "../dtos/page";
import { Page } from "../../domain/entities/page/page";

export type PersistencePage = {
  id: string;
  name: string;
  route: string;
  created_at: bigint;
  updated_at: bigint | null;
};

export class PageMapper {
  static toPersistence(entity: Page): PersistencePage {
    return {
      id: entity.id,
      name: entity.name,
      route: entity.route,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistencePage): Page {
    return new Page({
      id: persistenceEntity.id,
      name: persistenceEntity.name,
      route: persistenceEntity.route,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Page): IPageDto {
    return {
      id: entityDomain.id,
      name: entityDomain.name,
      route: entityDomain.route,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
