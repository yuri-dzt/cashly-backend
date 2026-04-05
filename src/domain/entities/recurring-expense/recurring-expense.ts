import { v4 as uuidv4 } from 'uuid';

import { Create, Update } from '../../../shared/utils';

export type IRecurringExpense = {
  id: string
  organization_id: string
  name: string
  description?: string
  value: number
  due_day: number
  is_active: boolean
  created_at: number
  updated_at?: number
};

export type RecurringExpenseProps = Create<IRecurringExpense>
export type UpdateRecurringExpenseProps = Update<IRecurringExpense>

export type RecurringExpensesCollection = RecurringExpense[]

export class RecurringExpense {
  protected props: IRecurringExpense;

  get id() { return this.props.id }
  get organization_id() { return this.props.organization_id }
  get name() { return this.props.name }
  get description() { return this.props.description }
  get value() { return this.props.value }
  get due_day() { return this.props.due_day }
  get is_active() { return this.props.is_active }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: RecurringExpenseProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      is_active: props.is_active !== undefined ? props.is_active : true,
      created_at: props.created_at || Date.now(),
    }
  }

  public update({ name, description, value, due_day, is_active }: UpdateRecurringExpenseProps) {
    if (name !== undefined) this.props.name = name
    if (description !== undefined) this.props.description = description
    if (value !== undefined) this.props.value = value
    if (due_day !== undefined) this.props.due_day = due_day
    if (is_active !== undefined) this.props.is_active = is_active

    this.props.updated_at = Date.now()
  }
}
