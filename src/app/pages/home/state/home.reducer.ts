import { createReducer, on } from '@ngrx/store';
import {
  loadProducts,
  loadProductsError,
  loadProductsSuccess,
  setBrand,
  setCategory,
  setSearch,
} from './home.actions';
import { initialHomeState } from './home.state';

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
  on(setSearch, (state, { search }) => ({
    ...state,
    search,
  })),
  on(setBrand, (state, { brand }) => ({
    ...state,
    brand,
  })),
  on(setCategory, (state, { category }) => ({
    ...state,
    category,
  })),
);
