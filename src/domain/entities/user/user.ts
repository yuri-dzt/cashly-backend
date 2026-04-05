import { v4 as uuidv4 } from 'uuid';

import { UserRole } from './enum';
import { Create, Update } from '../../../shared/utils';
import { Account, AccountProps } from '../../../shared/account';

export type IUser = AccountProps & {
  organization_id: string
  role: UserRole
};

export type UserProps = Create<IUser>
export type UpdateUserProps = Update<IUser>

export type UsersCollection = User[]

export class User extends Account<IUser> {
  get organization_id() { return this.props.organization_id }
  get role() { return this.props.role }

  constructor(props: UserProps) {
    super({
      ...props,
      id: props.id || uuidv4(),
      created_at: props.created_at || Date.now(),
    })
  }

  public update({ name, email, password, is_active, role }: UpdateUserProps) {
    if (name !== undefined) this.props.name = name
    if (email !== undefined) this.props.email = email
    if (password !== undefined) this.props.password = password
    if (is_active !== undefined) this.props.is_active = is_active
    if (role !== undefined) this.props.role = role

    this.props.updated_at = Date.now()
  }
}
