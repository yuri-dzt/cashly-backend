import { z } from "zod";
export const createClientSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters long').max(255),
  email: z.string().email('Invalid email address').max(255).optional(),
  document: z.string().max(255).optional(),
});
export type CreateClientRequestBody = z.infer<typeof createClientSchema>;
