import { CreatePlanController } from "../../controllers/plan/create";
import { PrismaPlanRepository } from "../../repositories/prisma/plan";
import { PrismaSystemOperatorRepository } from "../../repositories/prisma/system-operator";
import { CreatePlanUseCase } from "../../../app/use-cases/plan/create";

export const CreatePlanControllerFactory = () => {
  const planRepo = new PrismaPlanRepository();
  const systemOperatorRepo = new PrismaSystemOperatorRepository();
  const useCase = new CreatePlanUseCase(
    planRepo,
    systemOperatorRepo,
  );
  return new CreatePlanController(useCase);
};
