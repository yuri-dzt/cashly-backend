import { prisma } from "../../../shared/prisma/client";
import { PrismaError } from "../../../shared/prisma/error";
import { logger } from "../../logger";
import { ClientMapper } from "../../../contracts/mappers/client";
import { IClientRepository } from "../../../contracts/repositories/client";
import { Client, ClientsCollection } from "../../../domain/entities/client/client";

export class PrismaClientRepository implements IClientRepository {
  async create(entity: Client): Promise<void | Error> {
    try {
      await prisma.client.create({
        data: ClientMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async update(entity: Client): Promise<void | Error> {
    try {
      await prisma.client.update({
        where: { id: entity.id },
        data: ClientMapper.toPersistence(entity)
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async delete(id: string): Promise<void | Error> {
    try {
      await prisma.client.delete({
        where: { id }
      })
    } catch (err) {
      return new PrismaError((err as Error).message);
    }
  }

  async findById(id: string): Promise<Client | undefined> {
    try {
      const result = await prisma.client.findUnique({
        where: { id }
      });
      return result ? ClientMapper.toDomain({
        ...result,
        updated_at: result.updated_at ? result.updated_at : null
      }) : undefined
    } catch (err) {
      logger.error((err as PrismaError).message);
      return undefined
    }
  }

  async getAllByOrganization(organization_id: string): Promise<ClientsCollection> {
    try {
      const result = await prisma.client.findMany({
        where: { organization_id }
      })
      return result.map((client) => ClientMapper.toDomain({
        ...client,
        updated_at: client.updated_at ? client.updated_at : null
      }))
    } catch (err) {
      logger.error((err as PrismaError).message)
      return []
    }
  }
}
