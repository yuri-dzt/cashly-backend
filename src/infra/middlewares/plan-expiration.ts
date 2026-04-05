import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../shared/prisma/client";

// Routes that should still work with expired plans
const EXEMPT_ROUTES = ['/me', '/login', '/register', '/my-organization', '/plans/public'];

export async function checkPlanExpiration(req: Request, res: Response, next: NextFunction) {
  // Skip if no user context yet (public routes, before auth middleware)
  if (!req.user) return next();

  // Skip exempt routes
  if (EXEMPT_ROUTES.some(r => req.path.startsWith(r))) return next();

  const { organization_id, account_type } = req.user;

  // Only check for org users
  if (!organization_id || !['ADMIN', 'USER'].includes(account_type)) {
    return next();
  }

  try {
    const org = await prisma.organization.findUnique({
      where: { id: organization_id },
      select: { plan_expires_at: true },
    });

    if (!org) {
      return res.status(404).json({ code: "ORG_NOT_FOUND", message: "Organização não encontrada" });
    }

    if (org.plan_expires_at && Number(org.plan_expires_at) < Date.now()) {
      return res.status(403).json({
        code: "PLAN_EXPIRED",
        message: "Seu plano expirou. Renove para continuar usando o sistema.",
      });
    }

    next();
  } catch {
    return res.status(500).json({ message: "Erro ao verificar plano" });
  }
}
