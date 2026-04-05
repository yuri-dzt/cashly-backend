import { DeletePageUseCaseInput } from "./input";
import { DeletePageUseCaseError } from "./error";
import { IPageRepository } from "../../../../contracts/repositories/page";

export class DeletePageUseCase {
  constructor(
    private readonly pageRepo: IPageRepository,
  ) { }

  async execute(props: DeletePageUseCaseInput): Promise<undefined | DeletePageUseCaseError> {
    try {
      const entityExist = await this.pageRepo.findById(props.id);
      if (!entityExist) {
        return new DeletePageUseCaseError("Page not found");
      }

      await this.pageRepo.delete(entityExist.id);

      return undefined
    } catch {
      return new DeletePageUseCaseError("Error occurred while deleting page");
    }
  }
}
