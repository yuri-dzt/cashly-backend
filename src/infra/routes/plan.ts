import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";

import { createPlanSchema } from "../schemas/plan/create";
import { updatePlanSchema } from "../schemas/plan/update";
import { GetPlansControllerFactory } from "../factories/plan/get";
import { CreatePlanControllerFactory } from "../factories/plan/create";
import { UpdatePlanControllerFactory } from "../factories/plan/update";
import { DeletePlanControllerFactory } from "../factories/plan/delete";
import { CreatePlanUseCaseInput } from "../../app/use-cases/plan/create/input";
import { UpdatePlanUseCaseInput } from "../../app/use-cases/plan/update/input";
import { authorizeSuperAdminMiddleware, authorizeAdminRolesMiddleware } from "../middlewares/jwt";

const route = Router();

route.post('/plans', authorizeSuperAdminMiddleware, async (req: Request<any, any, CreatePlanUseCaseInput>, res: Response) => {
  try {
    const { name, price, max_users, max_contacts } = createPlanSchema.parse(req.body)

    const controller = CreatePlanControllerFactory();
    const response = await controller.handle({
      name,
      price,
      max_users,
      max_contacts,
      system_operator_id: req.user.account_id,
    })

    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      }));

      return res.status(400).json({ errors: formattedErrors });
    }

    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/plans/:id', authorizeSuperAdminMiddleware, async (req: Request<any, any, UpdatePlanUseCaseInput>, res: Response) => {
  try {
    const { id } = req.params
    const { name, price, max_users, max_contacts, is_active } = updatePlanSchema.parse(req.body)

    const controller = UpdatePlanControllerFactory();
    const response = await controller.handle({
      id,
      name,
      price,
      max_users,
      max_contacts,
      is_active,
    })

    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      }));

      return res.status(400).json({ errors: formattedErrors });
    }

    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/plans/:id', authorizeSuperAdminMiddleware, async (req: Request<any, any>, res: Response) => {
  try {
    const { id } = req.params

    const controller = DeletePlanControllerFactory();
    const response = await controller.handle({ id })

    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/plans', authorizeAdminRolesMiddleware, async (_req: Request, res: Response) => {
  try {
    const controller = GetPlansControllerFactory();
    const response = await controller.handle()

    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
