import type { NextFunction, Request, Response } from "express";

import { JwtService } from "../services/jwt";
import { UserRole } from "../../domain/entities/user/enum";
import { SystemOperatorRole } from "../../domain/entities/system-operator/enum";

const authorizeRoles = (allowedRoles: (SystemOperatorRole | UserRole)[]) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		const { authorization } = req.headers;

		if (!authorization) {
			return res.status(401).json({ code: "UNAUTHORIZED" });
		}

		const [, token] = authorization.split(" ");

		try {
			const jwtService = new JwtService();
			const decoded = jwtService.verify(token);

			if (decoded instanceof Error) {
				return res.status(401).json({ code: "TOKEN_INVALID" });
			}

		if (!allowedRoles.includes(decoded.account_type as SystemOperatorRole | UserRole)) {
			return res.status(401).json({ code: "UNAUTHORIZED" });
		}

		req.user = {
			account_id: decoded.account_id,
			account_type: decoded.account_type,
			organization_id: decoded.organization_id,
		};

		next();
		} catch {
			return res.status(401).json({ code: "TOKEN_INVALID" });
		}
	};
};

export const authorizeSuperAdminMiddleware = authorizeRoles([SystemOperatorRole.SUPER_ADMIN]);
export const authorizeAdminRolesMiddleware = authorizeRoles([SystemOperatorRole.SUPER_ADMIN, SystemOperatorRole.SUPPORT]);

export const authorizeOrganizationMiddleware = authorizeRoles([UserRole.ADMIN, UserRole.USER]);
export const authorizeOrganizationAdminMiddleware = authorizeRoles([UserRole.ADMIN]);

export const authorizeAllMiddleware = authorizeRoles([
	SystemOperatorRole.SUPER_ADMIN,
	SystemOperatorRole.SUPPORT,
	UserRole.ADMIN,
	UserRole.USER,
]);
