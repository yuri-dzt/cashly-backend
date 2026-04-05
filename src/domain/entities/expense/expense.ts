import { v4 as uuidv4 } from 'uuid';

import { FinancialStatus } from './enum';
import { Create, Update } from '../../../shared/utils';

export type IExpense = {
  id: string
  organization_id: string
  name: string
  description?: string
  value: number
  due_date: number
  paid_date?: number
  status: FinancialStatus
  created_at: number
  updated_at?: number
};

export type ExpenseProps = Create<IExpense>
export type UpdateExpenseProps = Update<IExpense>

export type ExpensesCollection = Expense[]

export class Expense {
  protected props: IExpense;

  get id() { return this.props.id }
  get organization_id() { return this.props.organization_id }
  get name() { return this.props.name }
  get description() { return this.props.description }
  get value() { return this.props.value }
  get due_date() { return this.props.due_date }
  get paid_date() { return this.props.paid_date }
  get status() { return this.props.status }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: ExpenseProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      status: props.status || FinancialStatus.OPEN,
      created_at: props.created_at || Date.now(),
    }
  }

  public update({ name, description, value, due_date, paid_date, status }: UpdateExpenseProps) {
    if (name !== undefined) this.props.name = name
    if (description !== undefined) this.props.description = description
    if (value !== undefined) this.props.value = value
    if (due_date !== undefined) this.props.due_date = due_date
    if (paid_date !== undefined) this.props.paid_date = paid_date
    if (status !== undefined) this.props.status = status

    this.props.updated_at = Date.now()
  }
}
