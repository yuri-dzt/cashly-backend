import { IRepository } from "."
import { Page, PagesCollection } from "../../domain/entities/page/page"

export interface IPageRepository extends IRepository<Page> {
  getAll: () => Promise<PagesCollection>
}
