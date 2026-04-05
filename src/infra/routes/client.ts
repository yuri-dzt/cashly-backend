import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import { createClientSchema } from "../schemas/client/create";
import { updateClientSchema } from "../schemas/client/update";
import { GetClientsControllerFactory } from "../factories/client/get";
import { CreateClientControllerFactory } from "../factories/client/create";
import { UpdateClientControllerFactory } from "../factories/client/update";
import { DeleteClientControllerFactory } from "../factories/client/delete";
import { authorizeOrganizationMiddleware } from "../middlewares/jwt";
import { checkPermission } from "../middlewares/permission";

const route = Router();

route.post('/clients', authorizeOrganizationMiddleware, checkPermission("/org/clients", "CREATE"), async (req: Request, res: Response) => {
  try {
    const { name, email, document } = createClientSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = CreateClientControllerFactory();
    const response = await controller.handle({ name, email, document, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/clients/:id', authorizeOrganizationMiddleware, checkPermission("/org/clients", "UPDATE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, email, document } = updateClientSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = UpdateClientControllerFactory();
    const response = await controller.handle({ id, name, email, document, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/clients/:id', authorizeOrganizationMiddleware, checkPermission("/org/clients", "DELETE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id
    const controller = DeleteClientControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/clients', authorizeOrganizationMiddleware, checkPermission("/org/clients", "VIEW"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id
    const controller = GetClientsControllerFactory();
    const response = await controller.handle({ organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
