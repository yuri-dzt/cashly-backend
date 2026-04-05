import { IPlan } from "../../../../domain/entities/plan/plan"

export type UpdatePlanUseCaseInput = Partial<Pick<IPlan, 'name' | 'price' | 'max_users' | 'max_contacts' | 'is_active'>> & {
  id: string
}
