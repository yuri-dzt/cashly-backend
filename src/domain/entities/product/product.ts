import { v4 as uuidv4 } from 'uuid';

import { Create, Update } from '../../../shared/utils';

export type IProduct = {
  id: string
  organization_id: string
  name: string
  description?: string
  price: number
  is_active: boolean
  created_at: number
  updated_at?: number
};

export type ProductProps = Create<IProduct>
export type UpdateProductProps = Update<IProduct>

export type ProductsCollection = Product[]

export class Product {
  protected props: IProduct;

  get id() { return this.props.id }
  get organization_id() { return this.props.organization_id }
  get name() { return this.props.name }
  get description() { return this.props.description }
  get price() { return this.props.price }
  get is_active() { return this.props.is_active }
  get created_at() { return this.props.created_at }
  get updated_at() { return this.props.updated_at }

  constructor(props: ProductProps) {
    this.props = {
      ...props,
      id: props.id || uuidv4(),
      is_active: props.is_active ?? true,
      created_at: props.created_at || Date.now(),
    }
  }

  public update({ name, description, price, is_active }: UpdateProductProps) {
    if (name !== undefined) this.props.name = name
    if (description !== undefined) this.props.description = description
    if (price !== undefined) this.props.price = price
    if (is_active !== undefined) this.props.is_active = is_active

    this.props.updated_at = Date.now()
  }
}
