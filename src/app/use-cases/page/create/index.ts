import { CreatePageUseCaseError } from "./error";
import { CreatePageUseCaseInput } from "./input";
import { IPageDto } from "../../../../contracts/dtos/page";
import { Page } from "../../../../domain/entities/page/page";
import { PageMapper } from "../../../../contracts/mappers/page";
import { IPageRepository } from "../../../../contracts/repositories/page";

export class CreatePageUseCase {
  constructor(
    private readonly pageRepo: IPageRepository,
  ) { }

  async execute(props: CreatePageUseCaseInput): Promise<IPageDto | CreatePageUseCaseError> {
    try {
      const entity = new Page({
        name: props.name,
        route: props.route,
      });

      await this.pageRepo.create(entity);
      return PageMapper.toDto(entity);
    } catch {
      return new CreatePageUseCaseError("Error occurred while creating page");
    }
  }
}
