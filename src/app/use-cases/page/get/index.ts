import { GetPagesUseCaseError } from "./error";
import { IPageDto } from "../../../../contracts/dtos/page";
import { PageMapper } from "../../../../contracts/mappers/page";
import { IPageRepository } from "../../../../contracts/repositories/page";

export class GetPagesUseCase {
  constructor(
    private readonly pageRepo: IPageRepository,
  ) { }

  async execute(): Promise<IPageDto[] | GetPagesUseCaseError> {
    try {
      const pages = await this.pageRepo.getAll();
      if (!pages) {
        return []
      }

      return pages.map(PageMapper.toDto)
    } catch {
      return new GetPagesUseCaseError("Error occurred while getting pages");
    }
  }
}
