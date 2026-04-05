import { z } from "zod";
export const assignUserPermissionSchema = z.object({
  user_id: z.string().max(255),
  permission_id: z.string().max(255),
});
export type AssignUserPermissionRequestBody = z.infer<typeof assignUserPermissionSchema>;
