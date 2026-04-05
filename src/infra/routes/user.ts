import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";

import { createUserSchema } from "../schemas/user/create";
import { updateUserSchema } from "../schemas/user/update";
import { GetUsersControllerFactory } from "../factories/user/get";
import { CreateUserControllerFactory } from "../factories/user/create";
import { UpdateUserControllerFactory } from "../factories/user/update";
import { DeleteUserControllerFactory } from "../factories/user/delete";
import { authorizeSuperAdminMiddleware, authorizeOrganizationAdminMiddleware, authorizeAllMiddleware } from "../middlewares/jwt";

const route = Router();

route.post('/users', authorizeAllMiddleware, async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, organization_id } = createUserSchema.parse(req.body)
    // Org ADMIN uses their own org; SUPER_ADMIN can specify any org
    const finalOrgId = req.user.organization_id || organization_id;
    const controller = CreateUserControllerFactory();
    const response = await controller.handle({ name, email, password, role, organization_id: finalOrgId })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/users/:id', authorizeAllMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, email, password, role, is_active } = updateUserSchema.parse(req.body)
    const organization_id = req.user.organization_id || ''
    const controller = UpdateUserControllerFactory();
    const response = await controller.handle({ id, name, email, password, role, is_active, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/users/:id', authorizeAllMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id || ''
    const controller = DeleteUserControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/users', authorizeAllMiddleware, async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id || (req.query.organization_id as string);
    if (!organization_id) {
      // Platform admin without org filter: return all users
      const { prisma } = await import("../../shared/prisma/client");
      const users = await prisma.user.findMany();
      const mapped = users.map(u => ({
        id: u.id,
        organization_id: u.organization_id,
        name: u.name,
        email: u.email,
        role: u.role,
        is_active: u.is_active,
        created_at: Number(u.created_at),
        updated_at: u.updated_at ? Number(u.updated_at) : undefined,
      }));
      return res.status(200).json(mapped);
    }
    const controller = GetUsersControllerFactory();
    const response = await controller.handle({ organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
