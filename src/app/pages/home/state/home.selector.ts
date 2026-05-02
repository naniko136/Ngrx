import { createFeatureSelector, createSelector } from '@ngrx/store';
import { HomeState } from './home.state';

const selectProductsState = createFeatureSelector<HomeState>('home');

export const selectProducts = createSelector(selectProductsState, (state) => state.products);
export const selectLoading = createSelector(selectProductsState, (state) => state.loading);
export const selectError = createSelector(selectProductsState, (state) => state.error);
