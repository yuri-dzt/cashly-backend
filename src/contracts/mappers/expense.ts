import { IExpenseDto } from "../dtos/expense";
import { FinancialStatus } from "../../domain/entities/expense/enum";
import { Expense } from "../../domain/entities/expense/expense";

export type PersistenceExpense = {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  value: bigint;
  due_date: bigint;
  paid_date: bigint | null;
  status: string;
  created_at: bigint;
  updated_at: bigint | null;
};

export class ExpenseMapper {
  static toPersistence(entity: Expense): PersistenceExpense {
    return {
      id: entity.id,
      organization_id: entity.organization_id,
      name: entity.name,
      description: entity.description || null,
      value: BigInt(entity.value),
      due_date: BigInt(entity.due_date),
      paid_date: entity.paid_date ? BigInt(entity.paid_date) : null,
      status: entity.status,
      created_at: BigInt(entity.created_at),
      updated_at: entity.updated_at ? BigInt(entity.updated_at) : null
    }
  }

  static toDomain(persistenceEntity: PersistenceExpense): Expense {
    return new Expense({
      id: persistenceEntity.id,
      organization_id: persistenceEntity.organization_id,
      name: persistenceEntity.name,
      description: persistenceEntity.description || undefined,
      value: Number(persistenceEntity.value),
      due_date: Number(persistenceEntity.due_date),
      paid_date: persistenceEntity.paid_date ? Number(persistenceEntity.paid_date) : undefined,
      status: persistenceEntity.status as FinancialStatus,
      created_at: Number(persistenceEntity.created_at),
      updated_at: persistenceEntity.updated_at ? Number(persistenceEntity.updated_at) : undefined,
    });
  }

  static toDto(entityDomain: Expense): IExpenseDto {
    return {
      id: entityDomain.id,
      organization_id: entityDomain.organization_id,
      name: entityDomain.name,
      description: entityDomain.description,
      value: entityDomain.value,
      due_date: entityDomain.due_date,
      paid_date: entityDomain.paid_date,
      status: entityDomain.status,
      created_at: entityDomain.created_at,
      updated_at: entityDomain.updated_at,
    }
  }
}
