import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../shared/prisma/client";
import { UserRole } from "../../domain/entities/user/enum";

export const checkPermission = (route: string, action: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Check plan expiration first
    const { organization_id } = req.user;
    if (organization_id) {
      const org = await prisma.organization.findUnique({
        where: { id: organization_id },
        select: { plan_expires_at: true },
      });

      if (org?.plan_expires_at && Number(org.plan_expires_at) < Date.now()) {
        return res.status(403).json({
          code: "PLAN_EXPIRED",
          message: "Seu plano expirou. Renove para continuar usando o sistema.",
        });
      }
    }

    // ADMIN has full permission access
    if (req.user.account_type === UserRole.ADMIN) {
      return next();
    }

    try {
      const page = await prisma.page.findFirst({
        where: { route },
      });

      if (!page) {
        return res.status(403).json({
          code: "FORBIDDEN",
          message: "Sem permissão para esta ação",
        });
      }

      const permission = await prisma.permission.findFirst({
        where: { page_id: page.id, action },
      });

      if (!permission) {
        return res.status(403).json({
          code: "FORBIDDEN",
          message: "Sem permissão para esta ação",
        });
      }

      const userPermission = await prisma.userPermission.findFirst({
        where: {
          user_id: req.user.account_id,
          permission_id: permission.id,
        },
      });

      if (!userPermission) {
        return res.status(403).json({
          code: "FORBIDDEN",
          message: "Sem permissão para esta ação",
        });
      }

      return next();
    } catch {
      return res.status(500).json({ message: "Erro ao verificar permissões" });
    }
  };
};
