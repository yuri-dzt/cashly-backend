import { z } from "zod";
export const createRevenueSchema = z.object({
  value: z.number().min(1, 'Value must be positive'),
  sale_id: z.string().min(1, 'Sale ID is required').max(255),
  billing_date: z.number().min(1, 'Billing date is required'),
  payment_method: z.string().min(1, 'Payment method is required').max(255),
  is_installment: z.boolean().optional().default(false),
});
export type CreateRevenueRequestBody = z.infer<typeof createRevenueSchema>;
