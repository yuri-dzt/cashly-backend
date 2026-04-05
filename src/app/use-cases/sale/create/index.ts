import { v4 as uuidv4 } from "uuid";
import { prisma } from "../../../../shared/prisma/client";
import { CreateSaleUseCaseError } from "./error";
import { CreateSaleUseCaseInput } from "./input";
import { ISaleDto } from "../../../../contracts/dtos/sale";
import { Sale } from "../../../../domain/entities/sale/sale";
import { Revenue } from "../../../../domain/entities/revenue/revenue";
import { SaleMapper } from "../../../../contracts/mappers/sale";
import { ISaleRepository } from "../../../../contracts/repositories/sale";
import { IClientRepository } from "../../../../contracts/repositories/client";
import { IRevenueRepository } from "../../../../contracts/repositories/revenue";

export class CreateSaleUseCase {
  constructor(
    private readonly saleRepo: ISaleRepository,
    private readonly clientRepo: IClientRepository,
    private readonly revenueRepo: IRevenueRepository,
  ) { }

  async execute(props: CreateSaleUseCaseInput): Promise<ISaleDto | CreateSaleUseCaseError> {
    try {
      const client = await this.clientRepo.findById(props.client_id);
      if (!client || client.organization_id !== props.organization_id) {
        return new CreateSaleUseCaseError("Client not found");
      }

      const entity = new Sale({
        organization_id: props.organization_id,
        client_id: props.client_id,
        value: props.value,
        description: props.description,
      });

      await this.saleRepo.create(entity);

      // Save sale items
      if (props.items && props.items.length > 0) {
        for (const item of props.items) {
          const saleItem = {
            id: uuidv4(),
            sale_id: entity.id,
            product_id: item.product_id,
            quantity: item.quantity,
            unit_price: item.unit_price,
            created_at: Date.now()
          };
          await prisma.saleItem.create({
            data: {
              id: saleItem.id,
              sale_id: saleItem.sale_id,
              product_id: saleItem.product_id,
              quantity: saleItem.quantity,
              unit_price: BigInt(saleItem.unit_price),
              created_at: BigInt(saleItem.created_at),
            }
          });
        }
      }

      // Auto-generate revenue entries
      const installments = props.installments;
      const installmentValue = Math.floor(props.value / installments);
      const remainder = props.value - installmentValue * installments;

      for (let i = 0; i < installments; i++) {
        // Add remainder to the first installment
        const value = i === 0 ? installmentValue + remainder : installmentValue;

        // Calculate billing date: add i months
        const baseDate = new Date(props.billing_date);
        const billingDate = new Date(baseDate);
        billingDate.setMonth(billingDate.getMonth() + i);

        const revenue = new Revenue({
          organization_id: props.organization_id,
          sale_id: entity.id,
          value,
          is_installment: installments > 1,
          billing_date: billingDate.getTime(),
          payment_method: props.payment_method,
        });

        await this.revenueRepo.create(revenue);
      }

      return SaleMapper.toDto(entity);
    } catch {
      return new CreateSaleUseCaseError("Error occurred while creating sale");
    }
  }
}
