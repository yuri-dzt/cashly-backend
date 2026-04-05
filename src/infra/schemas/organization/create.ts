import { z } from "zod";

export const createOrganizationSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  email: z.string().email('Invalid email address').max(255),
  plan_id: z.string().min(1, 'Plan ID is required').max(255),
});

export type CreateOrganizationRequestBody = z.infer<typeof createOrganizationSchema>;
