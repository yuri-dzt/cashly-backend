import { IRecurringExpenseDto } from "../dtos/recurring-expense";
import { RecurringExpense } from "../../domain/entities/recurring-expense/recurring-expense";

export type PersistenceRecurringExpense = {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  value: bigint;
  due_day: number;
  is_active: boolean;
  created_at: bigint;
  updated_at: bigint | null;
};

export class RecurringExpenseMapper {
  static toPersistence(entity: RecurringExpense): PersistenceRecurringExpense {
    return {
      id: entity.id,
      organization_id: entity.organization_id,
      name: entity.name,
      description: entity.description || null,
      value: BigInt(entity.value),
      due_day: entity.due_day,
      is_active: entity.is_active,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceRecurringExpense): RecurringExpense {
    return new RecurringExpense({
      id: persistenceEntity.id,
      organization_id: persistenceEntity.organization_id,
      name: persistenceEntity.name,
      description: persistenceEntity.description || undefined,
      value: Number(persistenceEntity.value),
      due_day: persistenceEntity.due_day,
      is_active: persistenceEntity.is_active,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: RecurringExpense): IRecurringExpenseDto {
    return {
      id: entityDomain.id,
      organization_id: entityDomain.organization_id,
      name: entityDomain.name,
      description: entityDomain.description,
      value: entityDomain.value,
      due_day: entityDomain.due_day,
      is_active: entityDomain.is_active,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
