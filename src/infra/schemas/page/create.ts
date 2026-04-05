import { z } from "zod";
export const createPageSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long').max(255),
  route: z.string().min(1, 'Route must be at least 1 character long').max(255),
});
export type CreatePageRequestBody = z.infer<typeof createPageSchema>;
