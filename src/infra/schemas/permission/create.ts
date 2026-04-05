import { z } from "zod";
export const createPermissionSchema = z.object({
  page_id: z.string().max(255),
  action: z.string().max(255),
});
export type CreatePermissionRequestBody = z.infer<typeof createPermissionSchema>;
