import { IPlan } from "../../../../domain/entities/plan/plan"

export type GetPlansUseCaseInput = Pick<Partial<IPlan>, 'id' | 'name' | 'is_active'>
