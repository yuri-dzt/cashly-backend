import { z } from "zod";

export const createPlanSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  price: z.number().min(0, 'Price must be a positive number'),
  max_users: z.number().int().min(1, 'Max users must be at least 1'),
  max_contacts: z.number().int().min(1, 'Max contacts must be at least 1').optional(),
});

export type CreatePlanRequestBody = z.infer<typeof createPlanSchema>;
