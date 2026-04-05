import { z } from "zod";
export const createSaleSchema = z.object({
  value: z.number().min(1, 'Value must be at least 1'),
  description: z.string().max(1000).optional(),
  client_id: z.string().min(1, 'Client ID is required').max(255),
  payment_method: z.enum(['CASH', 'PIX', 'BOLETO', 'CREDIT_CARD']),
  installments: z.number().int().min(1).max(48).default(1),
  billing_date: z.number().min(1, 'Billing date is required'),
  items: z.array(z.object({
    product_id: z.string().min(1).max(255),
    quantity: z.number().int().min(1),
    unit_price: z.number().min(1),
  })).optional(),
});
export type CreateSaleRequestBody = z.infer<typeof createSaleSchema>;
