import { z } from "zod";
export const updateRevenueSchema = z.object({
  value: z.number().min(1, 'Value must be positive').optional(),
  status: z.string().max(255).optional(),
  paid_at: z.number().optional(),
  billing_date: z.number().optional(),
  payment_method: z.string().max(255).optional(),
});
export type UpdateRevenueRequestBody = z.infer<typeof updateRevenueSchema>;
