import { IPage } from "../../../../domain/entities/page/page"

export type CreatePageUseCaseInput = Pick<IPage, 'name' | 'route'>
