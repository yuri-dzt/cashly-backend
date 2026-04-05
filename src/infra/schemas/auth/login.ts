import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email('Invalid email address').max(255),
  password: z.string().min(4, 'Password must be at least 4 characters long').max(255),
});

export type LoginRequestBody = z.infer<typeof loginSchema>;
