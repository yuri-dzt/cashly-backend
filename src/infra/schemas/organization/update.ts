import { z } from "zod";

export const updateOrganizationSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255).optional(),
  email: z.string().email('Invalid email address').max(255).optional(),
  plan_id: z.string().max(255).optional(),
  is_active: z.boolean().optional(),
  plan_expires_at: z.number().optional(),
});

export type UpdateOrganizationRequestBody = z.infer<typeof updateOrganizationSchema>;
