import { v4 as uuidv4 } from "uuid";
import { prisma } from "../../shared/prisma/client";
import { logger } from "../logger";

const SYSTEM_PAGES = [
  { name: "Dashboard", route: "/org/dashboard" },
  { name: "Vendas", route: "/org/sales" },
  { name: "Receitas", route: "/org/revenues" },
  { name: "Despesas", route: "/org/expenses" },
  { name: "Despesas Recorrentes", route: "/org/recurring-expenses" },
  { name: "Produtos", route: "/org/products" },
  { name: "Clientes", route: "/org/clients" },
  { name: "Usuários", route: "/org/users" },
  { name: "Permissões", route: "/org/permissions" },
  { name: "Organização", route: "/org/organization" },
];

const ACTIONS = ["CREATE", "UPDATE", "DELETE", "VIEW"];

export async function seedPagesAndPermissions() {
  try {
    for (const page of SYSTEM_PAGES) {
      const existing = await prisma.page.findFirst({
        where: { route: page.route },
      });

      let pageId: string;

      if (!existing) {
        pageId = uuidv4();
        await prisma.page.create({
          data: {
            id: pageId,
            name: page.name,
            route: page.route,
            created_at: BigInt(Date.now()),
          },
        });
        logger.info(`Seed: Page "${page.name}" created`);
      } else {
        pageId = existing.id;
      }

      for (const action of ACTIONS) {
        const existingPerm = await prisma.permission.findFirst({
          where: { page_id: pageId, action },
        });

        if (!existingPerm) {
          await prisma.permission.create({
            data: {
              id: uuidv4(),
              page_id: pageId,
              action,
              created_at: BigInt(Date.now()),
            },
          });
        }
      }
    }

    logger.info("Seed: Pages and permissions verified");
  } catch (err) {
    logger.error(`Seed error: ${(err as Error).message}`);
  }
}
