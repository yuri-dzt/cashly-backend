import { z } from "zod";

export const updatePlanSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255).optional(),
  price: z.number().min(0, 'Price must be a positive number').optional(),
  max_users: z.number().int().min(1, 'Max users must be at least 1').optional(),
  max_contacts: z.number().int().min(1, 'Max contacts must be at least 1').optional(),
  is_active: z.boolean().optional(),
});

export type UpdatePlanRequestBody = z.infer<typeof updatePlanSchema>;
