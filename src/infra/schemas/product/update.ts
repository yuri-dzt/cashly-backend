import { z } from "zod";
export const updateProductSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255).optional(),
  description: z.string().max(1000).optional(),
  price: z.number().min(1, 'Price must be at least 1').optional(),
  is_active: z.boolean().optional(),
});
export type UpdateProductRequestBody = z.infer<typeof updateProductSchema>;
