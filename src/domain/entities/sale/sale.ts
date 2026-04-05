import { v4 as uuidv4 } from 'uuid';

import { Create, Update } from '../../../shared/utils';

export type ISale = {
  id: string
  organization_id: string
  client_id: string
  value: number
  description?: string
  created_at: number
  updated_at?: number
};

export type SaleProps = Create<ISale>
export type UpdateSaleProps = Update<ISale>

export type SalesCollection = Sale[]

export class Sale {
  protected props: ISale;

  get id() { return this.props.id }
  get organization_id() { return this.props.organization_id }
  get client_id() { return this.props.client_id }
  get value() { return this.props.value }
  get description() { return this.props.description }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: SaleProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      created_at: props.created_at || Date.now(),
    }
  }

  public update({ value, description, client_id }: UpdateSaleProps) {
    if (value !== undefined) this.props.value = value
    if (description !== undefined) this.props.description = description
    if (client_id !== undefined) this.props.client_id = client_id

    this.props.updated_at = Date.now()
  }
}
