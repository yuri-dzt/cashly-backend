import { IRevenueDto } from "../dtos/revenue";
import { FinancialStatus } from "../../domain/entities/expense/enum";
import { PaymentMethod } from "../../domain/entities/revenue/enum";
import { Revenue } from "../../domain/entities/revenue/revenue";

export type PersistenceRevenue = {
  id: string;
  organization_id: string;
  sale_id: string;
  value: bigint;
  is_installment: boolean;
  status: string;
  paid_at: bigint | null;
  billing_date: bigint;
  payment_method: string;
  created_at: bigint;
  updated_at: bigint | null;
};

export class RevenueMapper {
  static toPersistence(entity: Revenue): PersistenceRevenue {
    return {
      id: entity.id,
      organization_id: entity.organization_id,
      sale_id: entity.sale_id,
      value: BigInt(entity.value),
      is_installment: entity.is_installment,
      status: entity.status,
      paid_at: entity.paid_at ? BigInt(entity.paid_at) : null,
      billing_date: BigInt(entity.billing_date),
      payment_method: entity.payment_method,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceRevenue): Revenue {
    return new Revenue({
      id: persistenceEntity.id,
      organization_id: persistenceEntity.organization_id,
      sale_id: persistenceEntity.sale_id,
      value: Number(persistenceEntity.value),
      is_installment: persistenceEntity.is_installment,
      status: persistenceEntity.status as FinancialStatus,
      paid_at: persistenceEntity.paid_at ? Number(persistenceEntity.paid_at) : undefined,
      billing_date: Number(persistenceEntity.billing_date),
      payment_method: persistenceEntity.payment_method as PaymentMethod,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Revenue): IRevenueDto {
    return {
      id: entityDomain.id,
      organization_id: entityDomain.organization_id,
      sale_id: entityDomain.sale_id,
      value: entityDomain.value,
      is_installment: entityDomain.is_installment,
      status: entityDomain.status,
      paid_at: entityDomain.paid_at,
      billing_date: entityDomain.billing_date,
      payment_method: entityDomain.payment_method,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
