import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { SystemOperatorRole } from "../../../domain/entities/system-operator/enum";
import { UserRole } from "../../../domain/entities/user/enum";
import { FindByAccountResponse, IAccountRepository } from "../../../contracts/repositories/account";

export class PrismaAccountRepository implements IAccountRepository {
  async findByEmail(email: string): Promise<FindByAccountResponse | undefined> {
    try {
      const systemOperator = await prisma.systemOperator.findUnique({
        where: { email }
      });

      if (systemOperator) {
        return {
          account_id: systemOperator.id,
          account_type: systemOperator.role as SystemOperatorRole,
          account_password: systemOperator.password
        }
      }

      const user = await prisma.user.findUnique({
        where: { email }
      });

      if (user) {
        return {
          account_id: user.id,
          account_type: user.role as UserRole,
          account_password: user.password,
          organization_id: user.organization_id
        }
      }

      return undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }
}
