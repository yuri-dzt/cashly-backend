import { z } from "zod";
export const updateSaleSchema = z.object({
  value: z.number().min(1, 'Value must be at least 1').optional(),
  description: z.string().max(1000).optional(),
  client_id: z.string().max(255).optional(),
});
export type UpdateSaleRequestBody = z.infer<typeof updateSaleSchema>;
