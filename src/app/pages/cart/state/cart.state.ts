import { product } from '../../../models/all-products';

export interface cartItem {
  product: product;
  quantity: number;
}

export interface cartState {
  items: cartItem[];
}

export const initialState: cartState = {
  items: [],
};
