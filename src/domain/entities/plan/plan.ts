import { v4 as uuidv4 } from 'uuid';

import { Create, Update } from '../../../shared/utils';

export type IPlan = {
  id: string
  name: string
  price: number
  is_active: boolean
  max_users: number
  max_contacts?: number
  created_at: number
  updated_at?: number
};

export type PlanProps = Create<IPlan>
export type UpdatePlanProps = Update<IPlan>

export type PlansCollection = Plan[]

export class Plan {
  protected props: IPlan;

  get id() {
    return this.props.id
  }

  get name() {
    return this.props.name
  }

  get price() {
    return this.props.price
  }

  get is_active() {
    return this.props.is_active
  }

  get max_users() {
    return this.props.max_users
  }

  get max_contacts() {
    return this.props.max_contacts
  }

  get created_at() {
    return this.props.created_at
  }

  get updated_at() {
    return this.props.updated_at
  }

  constructor(props: PlanProps) {
    this.props = ({
      ...props,
      id: props.id || uuidv4(),
      created_at: props.created_at || Date.now(),
    })
  }

  public update({ name, price, max_users, max_contacts, is_active }: UpdatePlanProps) {
    if (name !== undefined) this.props.name = name
    if (price !== undefined) this.props.price = price
    if (max_users !== undefined) this.props.max_users = max_users
    if (max_contacts !== undefined) this.props.max_contacts = max_contacts
    if (is_active !== undefined) this.props.is_active = is_active

    this.props.updated_at = Date.now()
  }
}
