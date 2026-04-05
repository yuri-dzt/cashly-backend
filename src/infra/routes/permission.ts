import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import { createPageSchema } from "../schemas/page/create";
import { createPermissionSchema } from "../schemas/permission/create";
import { assignUserPermissionSchema } from "../schemas/user-permission/assign";
import { CreatePageControllerFactory } from "../factories/page/create";
import { GetPagesControllerFactory } from "../factories/page/get";
import { DeletePageControllerFactory } from "../factories/page/delete";
import { CreatePermissionControllerFactory } from "../factories/permission/create";
import { GetPermissionsControllerFactory } from "../factories/permission/get";
import { DeletePermissionControllerFactory } from "../factories/permission/delete";
import { AssignUserPermissionControllerFactory } from "../factories/user-permission/assign";
import { RevokeUserPermissionControllerFactory } from "../factories/user-permission/revoke";
import { GetUserPermissionsControllerFactory } from "../factories/user-permission/get-by-user";
import {
  authorizeSuperAdminMiddleware,
  authorizeAllMiddleware,
  authorizeOrganizationMiddleware,
  authorizeOrganizationAdminMiddleware,
} from "../middlewares/jwt";

const route = Router();

// Page routes

route.post('/pages', authorizeSuperAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { name, route: pageRoute } = createPageSchema.parse(req.body)
    const controller = CreatePageControllerFactory();
    const response = await controller.handle({ name, route: pageRoute })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/pages', authorizeAllMiddleware, async (req: Request, res: Response) => {
  try {
    const controller = GetPagesControllerFactory();
    const response = await controller.handle()
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/pages/:id', authorizeSuperAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const controller = DeletePageControllerFactory();
    const response = await controller.handle({ id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

// Permission routes

route.post('/permissions', authorizeSuperAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { page_id, action } = createPermissionSchema.parse(req.body)
    const controller = CreatePermissionControllerFactory();
    const response = await controller.handle({ page_id, action: action as any })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/permissions', authorizeAllMiddleware, async (req: Request, res: Response) => {
  try {
    const controller = GetPermissionsControllerFactory();
    const response = await controller.handle()
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/permissions/:id', authorizeSuperAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const controller = DeletePermissionControllerFactory();
    const response = await controller.handle({ id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

// UserPermission routes

route.post('/user-permissions', authorizeOrganizationAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { user_id, permission_id } = assignUserPermissionSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = AssignUserPermissionControllerFactory();
    const response = await controller.handle({ user_id, permission_id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/user-permissions/:id', authorizeOrganizationAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id
    const controller = RevokeUserPermissionControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/user-permissions/:userId', authorizeOrganizationMiddleware, async (req: Request, res: Response) => {
  try {
    const { userId } = req.params
    const organization_id = req.user.organization_id
    const controller = GetUserPermissionsControllerFactory();
    const response = await controller.handle({ user_id: userId, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
