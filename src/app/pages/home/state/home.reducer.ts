import { createReducer, on } from "@ngrx/store";
import { loadProducts, loadProductsError, loadProductsSuccess } from "./home.actions";
import { initialHomeState } from "./home.state";

export const homeReducer = createReducer(
  initialHomeState,
  on(loadProducts, (state) => ({
    ...state,
    loading: true,
  })),
  on(loadProductsSuccess, (state, action) => ({
    ...state,
    loading: false,
    products: action.products,
  })),
  on(loadProductsError, (state, action) => ({
    ...state,
    loading: false,
    error: action.error,
  })),
);
