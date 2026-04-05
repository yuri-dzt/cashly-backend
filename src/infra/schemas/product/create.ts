import { z } from "zod";
export const createProductSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  description: z.string().max(1000).optional(),
  price: z.number().min(1, 'Price must be at least 1'),
});
export type CreateProductRequestBody = z.infer<typeof createProductSchema>;
