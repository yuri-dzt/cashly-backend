import { UpdatePlanController } from "../../controllers/plan/update";
import { PrismaPlanRepository } from "../../repositories/prisma/plan";
import { UpdatePlanUseCase } from "../../../app/use-cases/plan/update";

export const UpdatePlanControllerFactory = () => {
  const planRepo = new PrismaPlanRepository();
  const useCase = new UpdatePlanUseCase(
    planRepo,
  );
  return new UpdatePlanController(useCase);
};
