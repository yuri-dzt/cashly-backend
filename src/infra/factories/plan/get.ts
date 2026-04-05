import { GetPlansController } from "../../controllers/plan/get";
import { PrismaPlanRepository } from "../../repositories/prisma/plan";
import { GetPlansUseCase } from "../../../app/use-cases/plan/get";

export const GetPlansControllerFactory = () => {
  const planRepo = new PrismaPlanRepository();
  const useCase = new GetPlansUseCase(
    planRepo,
  );
  return new GetPlansController(useCase);
};
