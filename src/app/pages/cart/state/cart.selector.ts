import { createFeatureSelector, createSelector } from '@ngrx/store';
import { cartState } from './cart.state';

const selectCartState = createFeatureSelector<cartState>('cart');

export const selectCartItems = createSelector(selectCartState, (state) => state.items);
export const selectCartCount = createSelector(selectCartItems, (items) =>
  items.reduce((total, item) => total + item.quantity, 0),
);
