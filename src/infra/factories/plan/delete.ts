import { DeletePlanController } from "../../controllers/plan/delete";
import { PrismaPlanRepository } from "../../repositories/prisma/plan";
import { DeletePlanUseCase } from "../../../app/use-cases/plan/delete";

export const DeletePlanControllerFactory = () => {
  const planRepo = new PrismaPlanRepository();
  const useCase = new DeletePlanUseCase(
    planRepo,
  );
  return new DeletePlanController(useCase);
};
