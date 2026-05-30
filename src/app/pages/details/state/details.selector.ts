import { createFeatureSelector, createSelector } from '@ngrx/store';
import { detailsState } from './details.state';

export const selectProductState = createFeatureSelector<detailsState>('details');

export const selectSelectedProduct = createSelector(
  selectProductState,
  (state) => state.selectedProducts,
);

export const selectLoading = createSelector(selectProductState, (state) => state.loading);
