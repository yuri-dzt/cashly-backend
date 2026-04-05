import { v4 as uuidv4 } from 'uuid';

import { Create, Update } from '../../../shared/utils';

export type IOrganization = {
  id: string
  plan_id: string
  name: string
  email: string
  is_active: boolean
  email_is_verified: boolean
  plan_started_at: number
  plan_expires_at?: number
  created_at: number
  updated_at?: number
};

export type OrganizationProps = Create<IOrganization>
export type UpdateOrganizationProps = Update<IOrganization>

export type OrganizationsCollection = Organization[]

export class Organization {
  protected props: IOrganization;

  get id() { return this.props.id }
  get plan_id() { return this.props.plan_id }
  get name() { return this.props.name }
  get email() { return this.props.email }
  get is_active() { return this.props.is_active }
  get email_is_verified() { return this.props.email_is_verified }
  get plan_started_at() { return this.props.plan_started_at }
  get plan_expires_at() { return this.props.plan_expires_at }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: OrganizationProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      email_is_verified: props.email_is_verified ?? false,
      plan_started_at: props.plan_started_at || Date.now(),
      created_at: props.created_at || Date.now(),
    }
  }

  public update({ name, email, is_active, plan_id, plan_expires_at, email_is_verified }: UpdateOrganizationProps) {
    if (name !== undefined) this.props.name = name
    if (email !== undefined) this.props.email = email
    if (plan_id !== undefined) this.props.plan_id = plan_id
    if (is_active !== undefined) this.props.is_active = is_active
    if (email_is_verified !== undefined) this.props.email_is_verified = email_is_verified
    if (plan_expires_at !== undefined) this.props.plan_expires_at = plan_expires_at

    this.props.updated_at = Date.now()
  }
}
