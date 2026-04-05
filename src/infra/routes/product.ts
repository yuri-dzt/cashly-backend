import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import { createProductSchema } from "../schemas/product/create";
import { updateProductSchema } from "../schemas/product/update";
import { GetProductsControllerFactory } from "../factories/product/get";
import { CreateProductControllerFactory } from "../factories/product/create";
import { UpdateProductControllerFactory } from "../factories/product/update";
import { DeleteProductControllerFactory } from "../factories/product/delete";
import { authorizeOrganizationMiddleware } from "../middlewares/jwt";
import { checkPermission } from "../middlewares/permission";

const route = Router();

route.post('/products', authorizeOrganizationMiddleware, checkPermission("/org/products", "CREATE"), async (req: Request, res: Response) => {
  try {
    const { name, description, price } = createProductSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = CreateProductControllerFactory();
    const response = await controller.handle({ name, description, price, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/products/:id', authorizeOrganizationMiddleware, checkPermission("/org/products", "UPDATE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, description, price, is_active } = updateProductSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = UpdateProductControllerFactory();
    const response = await controller.handle({ id, name, description, price, is_active, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/products/:id', authorizeOrganizationMiddleware, checkPermission("/org/products", "DELETE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id
    const controller = DeleteProductControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/products', authorizeOrganizationMiddleware, checkPermission("/org/products", "VIEW"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id
    const controller = GetProductsControllerFactory();
    const response = await controller.handle({ organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
