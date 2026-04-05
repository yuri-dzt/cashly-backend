import { z } from "zod";
export const updateRecurringExpenseSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255).optional(),
  description: z.string().max(1000).optional(),
  value: z.number().min(1, 'Value must be positive').optional(),
  due_day: z.number().int('Due day must be an integer').min(1, 'Due day must be at least 1').max(31, 'Due day must be at most 31').optional(),
  is_active: z.boolean().optional(),
});
export type UpdateRecurringExpenseRequestBody = z.infer<typeof updateRecurringExpenseSchema>;
