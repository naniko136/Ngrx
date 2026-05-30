import { product } from '../../../models/all-products';

export interface detailsState {
  selectedProducts: product | null;
  loading: boolean;
}

export const initialState: detailsState = {
  selectedProducts: null,
  loading: false,
};
