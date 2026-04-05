import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import { createSaleSchema } from "../schemas/sale/create";
import { updateSaleSchema } from "../schemas/sale/update";
import { GetSalesControllerFactory } from "../factories/sale/get";
import { CreateSaleControllerFactory } from "../factories/sale/create";
import { UpdateSaleControllerFactory } from "../factories/sale/update";
import { DeleteSaleControllerFactory } from "../factories/sale/delete";
import { authorizeOrganizationMiddleware } from "../middlewares/jwt";
import { checkPermission } from "../middlewares/permission";

const route = Router();

route.post('/sales', authorizeOrganizationMiddleware, checkPermission("/org/sales", "CREATE"), async (req: Request, res: Response) => {
  try {
    const { value, description, client_id, payment_method, installments, billing_date, items } = createSaleSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = CreateSaleControllerFactory();
    const response = await controller.handle({ value, description, client_id, payment_method, installments, billing_date, items, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/sales/:id', authorizeOrganizationMiddleware, checkPermission("/org/sales", "UPDATE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { value, description, client_id } = updateSaleSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = UpdateSaleControllerFactory();
    const response = await controller.handle({ id, value, description, client_id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/sales/:id', authorizeOrganizationMiddleware, checkPermission("/org/sales", "DELETE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id
    const controller = DeleteSaleControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/sales', authorizeOrganizationMiddleware, checkPermission("/org/sales", "VIEW"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id
    const controller = GetSalesControllerFactory();
    const response = await controller.handle({ organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
