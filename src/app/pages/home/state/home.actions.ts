import { createAction, props } from '@ngrx/store';
import { AllProducts } from '../../../models/all-products';

export const loadProducts = createAction('[home page] load products');
export const loadProductsSuccess = createAction(
  '[home page] load products success',
  props<{ products: AllProducts[] }>(),
);
export const loadProductsError = createAction(
  '[home page] load products error',
  props<{ error: string }>(),
);
