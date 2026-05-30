import { createAction, props } from '@ngrx/store';
import { product } from '../../../models/all-products';

export const loadDetailsProductById = createAction(
  '[details page] load product',
  props<{ id: string }>(),
);
export const loadDetailsProductSuccess = createAction(
  '[details page] load product success',
  props<{ product: product }>(),
);
export const loadDetailsProductError = createAction(
  '[home page] load products error',
  props<{ error: string }>(),
);
