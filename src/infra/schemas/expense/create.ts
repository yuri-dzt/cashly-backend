import { z } from "zod";
export const createExpenseSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  description: z.string().max(1000).optional(),
  value: z.number().min(1, 'Value must be positive'),
  due_date: z.number().min(1, 'Due date is required'),
});
export type CreateExpenseRequestBody = z.infer<typeof createExpenseSchema>;
