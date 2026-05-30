import { AllProducts } from '../../../models/all-products';

export interface HomeState {
  products: AllProducts[];
  loading: boolean;
  error: string | null;

  search: string;
  brand: string;
  category: string;
}

export const initialHomeState: HomeState = {
  products: [],
  loading: false,
  error: null,

  search: '',
  brand: '',
  category: '',
};
