import { AllProducts } from "../../../models/all-products";

export interface HomeState {
  products: AllProducts[];
  loading: boolean;
  error: string | null;
}

export const initialHomeState: HomeState = {
  products: [],
  loading: false,
  error: null,
};
