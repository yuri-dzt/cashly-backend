import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import { createExpenseSchema } from "../schemas/expense/create";
import { updateExpenseSchema } from "../schemas/expense/update";
import { GetExpensesControllerFactory } from "../factories/expense/get";
import { CreateExpenseControllerFactory } from "../factories/expense/create";
import { UpdateExpenseControllerFactory } from "../factories/expense/update";
import { DeleteExpenseControllerFactory } from "../factories/expense/delete";
import { authorizeOrganizationMiddleware } from "../middlewares/jwt";
import { checkPermission } from "../middlewares/permission";

const route = Router();

route.post('/expenses', authorizeOrganizationMiddleware, checkPermission("/org/expenses", "CREATE"), async (req: Request, res: Response) => {
  try {
    const { name, description, value, due_date } = createExpenseSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = CreateExpenseControllerFactory();
    const response = await controller.handle({ name, description, value, due_date, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/expenses/:id', authorizeOrganizationMiddleware, checkPermission("/org/expenses", "UPDATE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, description, value, due_date, paid_date, status } = updateExpenseSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = UpdateExpenseControllerFactory();
    const response = await controller.handle({ id, name, description, value, due_date, paid_date, status, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/expenses/:id', authorizeOrganizationMiddleware, checkPermission("/org/expenses", "DELETE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id
    const controller = DeleteExpenseControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/expenses', authorizeOrganizationMiddleware, checkPermission("/org/expenses", "VIEW"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id
    const controller = GetExpensesControllerFactory();
    const response = await controller.handle({ organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
