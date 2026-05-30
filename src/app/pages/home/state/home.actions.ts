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

export const setSearch = createAction('[home page] set search', props<{ search: string }>());
export const setBrand = createAction('[home page] set brand', props<{ brand: string }>());
export const setCategory = createAction('[home page] set category', props<{ category: string }>());
