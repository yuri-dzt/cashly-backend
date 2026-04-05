import { v4 as uuidv4 } from 'uuid';

import { Create } from '../../../shared/utils';

export type IUserPermission = {
  id: string
  user_id: string
  permission_id: string
  created_at: number
  updated_at?: number
};

export type UserPermissionProps = Create<IUserPermission>

export type UserPermissionsCollection = UserPermission[]

export class UserPermission {
  protected props: IUserPermission;

  get id() { return this.props.id }
  get user_id() { return this.props.user_id }
  get permission_id() { return this.props.permission_id }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: UserPermissionProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      created_at: props.created_at || Date.now(),
    }
  }
}
