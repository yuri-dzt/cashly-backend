import { IPlan } from "../../../../domain/entities/plan/plan"

export type DeletePlanUseCaseInput = Pick<IPlan, 'id'>
