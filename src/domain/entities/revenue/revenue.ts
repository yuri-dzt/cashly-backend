import { v4 as uuidv4 } from 'uuid';

import { PaymentMethod } from './enum';
import { FinancialStatus } from '../expense/enum';
import { Create, Update } from '../../../shared/utils';

export type IRevenue = {
  id: string
  organization_id: string
  sale_id: string
  value: number
  is_installment: boolean
  status: FinancialStatus
  paid_at?: number
  billing_date: number
  payment_method: PaymentMethod
  created_at: number
  updated_at?: number
};

export type RevenueProps = Create<IRevenue>
export type UpdateRevenueProps = Update<IRevenue>

export type RevenuesCollection = Revenue[]

export class Revenue {
  protected props: IRevenue;

  get id() { return this.props.id }
  get organization_id() { return this.props.organization_id }
  get sale_id() { return this.props.sale_id }
  get value() { return this.props.value }
  get is_installment() { return this.props.is_installment }
  get status() { return this.props.status }
  get paid_at() { return this.props.paid_at }
  get billing_date() { return this.props.billing_date }
  get payment_method() { return this.props.payment_method }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: RevenueProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      status: props.status || FinancialStatus.OPEN,
      created_at: props.created_at || Date.now(),
    }
  }

  public update({ value, status, paid_at, billing_date, payment_method }: UpdateRevenueProps) {
    if (value !== undefined) this.props.value = value
    if (status !== undefined) this.props.status = status
    if (paid_at !== undefined) this.props.paid_at = paid_at
    if (billing_date !== undefined) this.props.billing_date = billing_date
    if (payment_method !== undefined) this.props.payment_method = payment_method

    this.props.updated_at = Date.now()
  }
}
