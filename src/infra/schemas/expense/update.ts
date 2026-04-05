import { z } from "zod";
export const updateExpenseSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255).optional(),
  description: z.string().max(1000).optional(),
  value: z.number().min(1, 'Value must be positive').optional(),
  due_date: z.number().optional(),
  paid_date: z.number().optional(),
  status: z.string().max(255).optional(),
});
export type UpdateExpenseRequestBody = z.infer<typeof updateExpenseSchema>;
