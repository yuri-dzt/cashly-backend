import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  email: z.string().email('Invalid email address').max(255),
  password: z.string().min(4, 'Password must be at least 4 characters long').max(255),
  role: z.string().min(3, 'Role must be at least 3 characters long').max(255),
  organization_id: z.string().min(1, 'Organization ID is required').max(255),
});

export type CreateUserRequestBody = z.infer<typeof createUserSchema>;
