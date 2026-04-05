import { z } from "zod";

export const createFirstSystemOperatorSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  email: z.string().email('Invalid email address').max(255),
  password: z.string().min(4, 'Password must be at least 4 characters long').max(255),
  secret_key: z.string().min(3, 'Secret key must be at least 3 characters long').max(255),
});

export type CreateFirstSystemOperatorRequestBody = z.infer<typeof createFirstSystemOperatorSchema>;
