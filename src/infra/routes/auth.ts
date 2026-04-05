import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import rateLimit from "express-rate-limit";

import { loginSchema } from "../schemas/auth/login";
import { registerSchema } from "../schemas/auth/register";
import { LoginControllerFactory } from "../factories/auth/login";
import { RegisterControllerFactory } from "../factories/auth/register";
import { LoginUseCaseInput } from "../../app/use-cases/auth/login/input";
import { RegisterUseCaseInput } from "../../app/use-cases/auth/register/input";
import { PrismaPlanRepository } from "../repositories/prisma/plan";
import { authorizeAllMiddleware } from "../middlewares/jwt";
import { prisma } from "../../shared/prisma/client";

const route = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10, // 10 tentativas por IP
  message: { message: "Muitas tentativas, tente novamente em 15 minutos" },
  standardHeaders: true,
  legacyHeaders: false,
});

route.post('/login', authLimiter, async (req: Request<any, any, LoginUseCaseInput>, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body)

    const controller = LoginControllerFactory();
    const response = await controller.handle({
      email,
      password,
    })

    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      }));

      return res.status(400).json({ errors: formattedErrors });
    }

    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.post('/register', authLimiter, async (req: Request<any, any, RegisterUseCaseInput>, res: Response) => {
  try {
    const { organization_name, user_name, email, password, plan_id } = registerSchema.parse(req.body)

    const controller = RegisterControllerFactory();
    const response = await controller.handle({
      organization_name,
      user_name,
      email,
      password,
      plan_id,
    })

    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      }));

      return res.status(400).json({ errors: formattedErrors });
    }

    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/me', authorizeAllMiddleware, async (req: Request, res: Response) => {
  try {
    const { account_id, account_type, organization_id } = req.user;

    // Platform operator
    if (['SUPER_ADMIN', 'SUPPORT'].includes(account_type)) {
      const operator = await prisma.systemOperator.findUnique({ where: { id: account_id } });
      if (!operator) return res.status(404).json({ message: "Account not found" });
      return res.status(200).json({
        name: operator.name,
        email: operator.email,
        role: operator.role,
      });
    }

    // Org user
    const user = await prisma.user.findUnique({ where: { id: account_id } });
    if (!user) return res.status(404).json({ message: "Account not found" });

    const org = organization_id
      ? await prisma.organization.findUnique({ where: { id: organization_id } })
      : null;

    return res.status(200).json({
      name: user.name,
      email: user.email,
      role: user.role,
      organization_name: org?.name || null,
    });
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/plans/public', async (_req: Request, res: Response) => {
  try {
    const planRepo = new PrismaPlanRepository();
    const plans = await planRepo.getAll();
    const activePlans = plans
      .filter(p => p.is_active)
      .map(p => ({ id: p.id, name: p.name, price: p.price, max_users: p.max_users, max_contacts: p.max_contacts }));
    return res.status(200).json(activePlans)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
