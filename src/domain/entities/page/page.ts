import { v4 as uuidv4 } from 'uuid';

import { Create } from '../../../shared/utils';

export type IPage = {
  id: string
  name: string
  route: string
  created_at: number
  updated_at?: number
};

export type PageProps = Create<IPage>

export type PagesCollection = Page[]

export class Page {
  protected props: IPage;

  get id() { return this.props.id }
  get name() { return this.props.name }
  get route() { return this.props.route }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: PageProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      created_at: props.created_at || Date.now(),
    }
  }
}
