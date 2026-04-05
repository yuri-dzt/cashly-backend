import { ZodError } from "zod";
import { type Request, type Response, Router } from "express";
import { createRecurringExpenseSchema } from "../schemas/recurring-expense/create";
import { updateRecurringExpenseSchema } from "../schemas/recurring-expense/update";
import { GetRecurringExpensesControllerFactory } from "../factories/recurring-expense/get";
import { CreateRecurringExpenseControllerFactory } from "../factories/recurring-expense/create";
import { UpdateRecurringExpenseControllerFactory } from "../factories/recurring-expense/update";
import { DeleteRecurringExpenseControllerFactory } from "../factories/recurring-expense/delete";
import { authorizeOrganizationMiddleware } from "../middlewares/jwt";
import { checkPermission } from "../middlewares/permission";

const route = Router();

route.post('/recurring-expenses', authorizeOrganizationMiddleware, checkPermission("/org/recurring-expenses", "CREATE"), async (req: Request, res: Response) => {
  try {
    const { name, description, value, due_day } = createRecurringExpenseSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = CreateRecurringExpenseControllerFactory();
    const response = await controller.handle({ name, description, value, due_day, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.patch('/recurring-expenses/:id', authorizeOrganizationMiddleware, checkPermission("/org/recurring-expenses", "UPDATE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { name, description, value, due_day, is_active } = updateRecurringExpenseSchema.parse(req.body)
    const organization_id = req.user.organization_id
    const controller = UpdateRecurringExpenseControllerFactory();
    const response = await controller.handle({ id, name, description, value, due_day, is_active, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map(e => ({ field: e.path.join('.'), message: e.message }));
      return res.status(400).json({ errors: formattedErrors });
    }
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.delete('/recurring-expenses/:id', authorizeOrganizationMiddleware, checkPermission("/org/recurring-expenses", "DELETE"), async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const organization_id = req.user.organization_id
    const controller = DeleteRecurringExpenseControllerFactory();
    const response = await controller.handle({ id, organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

route.get('/recurring-expenses', authorizeOrganizationMiddleware, checkPermission("/org/recurring-expenses", "VIEW"), async (req: Request, res: Response) => {
  try {
    const organization_id = req.user.organization_id
    const controller = GetRecurringExpensesControllerFactory();
    const response = await controller.handle({ organization_id })
    return res.status(response.status_code).json(response.body)
  } catch (err) {
    return res.status(500).json({ message: "Erro interno do servidor" });
  }
})

export default route
