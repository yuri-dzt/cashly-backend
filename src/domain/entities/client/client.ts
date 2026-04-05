import { v4 as uuidv4 } from 'uuid';

import { Create, Update } from '../../../shared/utils';

export type IClient = {
  id: string
  organization_id: string
  name: string
  email?: string
  document?: string
  created_at: number
  updated_at?: number
};

export type ClientProps = Create<IClient>
export type UpdateClientProps = Update<IClient>

export type ClientsCollection = Client[]

export class Client {
  protected props: IClient;

  get id() { return this.props.id }
  get organization_id() { return this.props.organization_id }
  get name() { return this.props.name }
  get email() { return this.props.email }
  get document() { return this.props.document }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: ClientProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      created_at: props.created_at || Date.now(),
    }
  }

  public update({ name, email, document }: UpdateClientProps) {
    if (name !== undefined) this.props.name = name
    if (email !== undefined) this.props.email = email
    if (document !== undefined) this.props.document = document

    this.props.updated_at = Date.now()
  }
}
