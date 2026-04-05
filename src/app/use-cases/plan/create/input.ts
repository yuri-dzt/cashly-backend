import { IPlan } from "../../../../domain/entities/plan/plan"

export type CreatePlanUseCaseInput = Pick<IPlan, 'name' | 'price' | 'max_users' | 'max_contacts'> & {
  system_operator_id: string
}
