import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import { updateRevenueSchema } from "../schemas/revenue/update";
import { GetRevenuesControllerFactory } from "../factories/revenue/get";
import { UpdateRevenueControllerFactory } from "../factories/revenue/update";
import { DeleteRevenueControllerFactory } from "../factories/revenue/delete";
import { authorizeOrganizationMiddleware } from "../middlewares/jwt";
import { checkPermission } from "../middlewares/permission";

const route = Router();

route.patch('/revenues/:id', authorizeOrganizationMiddleware, checkPermission("/org/revenues", "UPDATE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { value, status, paid_at, billing_date, payment_method } = updateRevenueSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = UpdateRevenueControllerFactory();
    const response = await controller.handle({ id, value, status, paid_at, billing_date, payment_method, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/revenues/:id', authorizeOrganizationMiddleware, checkPermission("/org/revenues", "DELETE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id
    const controller = DeleteRevenueControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/revenues', authorizeOrganizationMiddleware, checkPermission("/org/revenues", "VIEW"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id
    const controller = GetRevenuesControllerFactory();
    const response = await controller.handle({ organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
