import { createReducer, on } from '@ngrx/store';
import { initialState } from './cart.state';
import {
  addToCart,
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from './cart.actions';

export const cartReducer = createReducer(
  initialState,

  on(addToCart, (state, { product }) => {
    const existingItem = state.items.find((item) => item.product.id === product.id);

    if (existingItem) {
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      };
    }

    return {
      ...state,
      items: [...state.items, { product, quantity: 1 }],
    };
  }),
  on(removeFromCart, (state, { id }) => ({
    ...state,
    items: state.items.filter((item) => item.product.id !== id),
  })),
  on(clearCart, (state) => ({
    ...state,
    items: [],
  })),
  on(increaseQuantity, (state, { id }) => ({
    ...state,
    items: state.items.map((item) =>
      item.product.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    ),
  })),
  on(decreaseQuantity, (state, { id }) => ({
    ...state,
    items: state.items
      .map((item) => (item.product.id === id ? { ...item, quantity: item.quantity - 1 } : item))
      .filter((item) => item.quantity > 0),
  })),
);
