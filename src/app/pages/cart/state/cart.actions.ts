import { createAction, props } from '@ngrx/store';
import { product } from '../../../models/all-products';

export const addToCart = createAction('[Cart] add to cart', props<{ product: product }>());
export const removeFromCart = createAction('[Cart] remove from cart', props<{ id: number }>());
export const clearCart = createAction('[Cart] clearcart');
export const increaseQuantity = createAction('[Cart] increase quantity', props<{ id: number }>());
export const decreaseQuantity = createAction('[Cart] decrease quantity', props<{ id: number }>());
