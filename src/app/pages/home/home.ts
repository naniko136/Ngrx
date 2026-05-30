import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { HomeState } from './state/home.state';
import {
  selectError,
  selectFilteredProducts,
  selectLoading,
  selectProducts,
} from './state/home.selector';
import { loadProducts } from './state/home.actions';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { product } from '../../models/all-products';
import { addToCart } from '../cart/state/cart.actions';
import { Header } from '../../shared/header/header';
import { Search } from '../search/search';
import { AppState } from '../../state/app.state';
import { selectIsLoggedIn } from '../../auth/state/auth.selector';
import { take } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Search],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private store = inject(Store<AppState>);
  private router = inject(Router);

  products$ = this.store.select(selectFilteredProducts);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  ngOnInit(): void {
    this.store.dispatch(loadProducts());
  }

  goToDetails(id: number) {
    this.router.navigate(['/product', id]);
  }

  addToCart(product: product) {
    this.store
      .select(selectIsLoggedIn)
      .pipe(take(1))
      .subscribe((isLoggedIn) => {
        if (!isLoggedIn) {
          alert('Please login first');
          return;
        }
        this.store.dispatch(addToCart({ product }));
      });
  }
}
