import { z } from "zod";

export const updateUserSchema = z.object({
  name: z.string().max(255).optional(),
  email: z.string().email('Invalid email address').max(255).optional(),
  password: z.string().min(4, 'Password must be at least 4 characters long').max(255).optional(),
  role: z.string().max(255).optional(),
  is_active: z.boolean().optional(),
});

export type UpdateUserRequestBody = z.infer<typeof updateUserSchema>;
