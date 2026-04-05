import { z } from "zod";

export const createSystemOperatorSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  email: z.string().email('Invalid email address').max(255),
  password: z.string().min(4, 'Password must be at least 4 characters long').max(255),
  role: z.string().min(3, 'Role must be at least 3 characters long').max(255),
});

export type CreateSystemOperatorRequestBody = z.infer<typeof createSystemOperatorSchema>;
