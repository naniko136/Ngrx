import { product } from './../../../models/all-products';
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { HomeState } from './home.state';

const selectProductsState = createFeatureSelector<HomeState>('home');

export const selectProducts = createSelector(selectProductsState, (state) => state.products);
export const selectLoading = createSelector(selectProductsState, (state) => state.loading);
export const selectError = createSelector(selectProductsState, (state) => state.error);

export const selectFilters = createSelector(selectProductsState, (state) => ({
  search: state.search,
  brand: state.brand,
  category: state.category,
}));

export const selectFilteredProducts = createSelector(
  selectProducts,
  selectFilters,
  (products, filters) => {
    const { search, brand, category } = filters;

    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = category ? p.category === category : true;

      const matchesBrand = brand ? p.brand === brand : true;

      return matchesSearch && matchesBrand && matchesCategory;
    });
  },
);
