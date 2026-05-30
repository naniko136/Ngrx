import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { cartState } from './state/cart.state';
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from './state/cart.actions';
import { product } from '../../models/all-products';
import { selectCartCount, selectCartItems } from './state/cart.selector';
import { CommonModule } from '@angular/common';
import { AppState } from '../../state/app.state';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  private store = inject(Store<AppState>);

  items$ = this.store.select(selectCartItems);
  count$ = this.store.select(selectCartCount);

  increase(id: number) {
    this.store.dispatch(increaseQuantity({ id }));
  }

  decrease(id: number) {
    this.store.dispatch(decreaseQuantity({ id }));
  }

  removeCart(id: number) {
    this.store.dispatch(removeFromCart({ id }));
  }
}
