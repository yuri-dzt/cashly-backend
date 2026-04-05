import { v4 as uuidv4 } from 'uuid';

import { PermissionAction } from './enum';
import { Create } from '../../../shared/utils';

export type IPermission = {
  id: string
  page_id: string
  action: PermissionAction
  created_at: number
  updated_at?: number
};

export type PermissionProps = Create<IPermission>

export type PermissionsCollection = Permission[]

export class Permission {
  protected props: IPermission;

  get id() { return this.props.id }
  get page_id() { return this.props.page_id }
  get action() { return this.props.action }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: PermissionProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      created_at: props.created_at || Date.now(),
    }
  }
}
