import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";

import { createOrganizationSchema } from "../schemas/organization/create";
import { updateOrganizationSchema } from "../schemas/organization/update";
import { GetOrganizationsControllerFactory } from "../factories/organization/get";
import { CreateOrganizationControllerFactory } from "../factories/organization/create";
import { UpdateOrganizationControllerFactory } from "../factories/organization/update";
import { DeleteOrganizationControllerFactory } from "../factories/organization/delete";
import { authorizeSuperAdminMiddleware, authorizeAdminRolesMiddleware, authorizeOrganizationMiddleware, authorizeOrganizationAdminMiddleware } from "../middlewares/jwt";
import { checkPermission } from "../middlewares/permission";
import { prisma } from "../../shared/prisma/client";

const route = Router();

route.post('/organizations', authorizeSuperAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { name, email, plan_id } = createOrganizationSchema.parse(req.body)
    const controller = CreateOrganizationControllerFactory();
    const response = await controller.handle({ name, email, plan_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/organizations/:id', authorizeSuperAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, email, plan_id, is_active, plan_expires_at } = updateOrganizationSchema.parse(req.body)
    const controller = UpdateOrganizationControllerFactory();
    const response = await controller.handle({ id, name, email, plan_id, is_active, plan_expires_at })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/organizations/:id', authorizeSuperAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const controller = DeleteOrganizationControllerFactory();
    const response = await controller.handle({ id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

// Org admin: renew plan (+1 month from now)
route.post('/my-organization/renew', authorizeOrganizationAdminMiddleware, async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id;
    const now = new Date();
    const expiresAt = new Date(now);
    expiresAt.setMonth(expiresAt.getMonth() + 1);

    await prisma.organization.update({
      where: { id: organization_id },
      data: {
        plan_started_at: BigInt(now.getTime()),
        plan_expires_at: BigInt(expiresAt.getTime()),
        updated_at: BigInt(now.getTime()),
      },
    });

    return res.status(200).json({
      message: "Plano renovado com sucesso",
      plan_expires_at: expiresAt.getTime(),
    });
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

// Org admin: view own organization
route.get('/my-organization', authorizeOrganizationMiddleware, checkPermission("/org/organization", "VIEW"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id;
    const org = await prisma.organization.findUnique({ where: { id: organization_id } });
    if (!org) return res.status(404).json({ message: "Organization not found" });
    return res.status(200).json({
      id: org.id,
      plan_id: org.plan_id,
      name: org.name,
      email: org.email,
      is_active: org.is_active,
      email_is_verified: org.email_is_verified,
      plan_started_at: Number(org.plan_started_at),
      plan_expires_at: org.plan_expires_at ? Number(org.plan_expires_at) : null,
      created_at: Number(org.created_at),
      updated_at: org.updated_at ? Number(org.updated_at) : null,
    });
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

// Org admin: update own organization (name, email only)
route.patch('/my-organization', authorizeOrganizationMiddleware, checkPermission("/org/organization", "UPDATE"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id;
    const { name, email } = req.body;
    const updateData: any = { updated_at: BigInt(Date.now()) };
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    await prisma.organization.update({ where: { id: organization_id }, data: updateData });
    const org = await prisma.organization.findUnique({ where: { id: organization_id } });
    return res.status(200).json({
      id: org!.id,
      plan_id: org!.plan_id,
      name: org!.name,
      email: org!.email,
      is_active: org!.is_active,
      email_is_verified: org!.email_is_verified,
      plan_started_at: Number(org!.plan_started_at),
      plan_expires_at: org!.plan_expires_at ? Number(org!.plan_expires_at) : null,
      created_at: Number(org!.created_at),
      updated_at: org!.updated_at ? Number(org!.updated_at) : null,
    });
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/organizations', authorizeAdminRolesMiddleware, async (_req: Request, res: Response) => {
  try {
    const controller = GetOrganizationsControllerFactory();
    const response = await controller.handle()
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
