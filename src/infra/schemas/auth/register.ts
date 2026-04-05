import { z } from "zod";

export const registerSchema = z.object({
  organization_name: z.string().min(3, "Nome da empresa deve ter no mínimo 3 caracteres").max(255),
  user_name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres").max(255),
  email: z.string().email("Email inválido").max(255),
  password: z.string().min(4, "Senha deve ter no mínimo 4 caracteres").max(255),
  plan_id: z.string().min(1, "Plano é obrigatório").max(255),
});
