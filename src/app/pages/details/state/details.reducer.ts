import { createReducer, on } from '@ngrx/store';
import { initialState } from './details.state';
import {
  loadDetailsProductById,
  loadDetailsProductError,
  loadDetailsProductSuccess,
} from './details.action';

export const detailsReducer = createReducer(
  initialState,
  on(loadDetailsProductById, (state) => ({
    ...state,
    loading: true,
    selectedProducts: null,
  })),
  on(loadDetailsProductSuccess, (state, action) => ({
    ...state,
    selectedProducts: action.product,
    loading: false,
  })),
  on(loadDetailsProductError, (state) => ({
    ...state,
    loading: false,
    error: 'load product failed',
  })),
);
