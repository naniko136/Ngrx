import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, take } from 'rxjs';
import { ProductsService } from '../../services/products.service';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { detailsState } from './state/details.state';

import { selectLoading, selectSelectedProduct } from './state/details.selector';
import { loadDetailsProductById } from './state/details.action';
import { product } from '../../models/all-products';
import { addToCart } from '../cart/state/cart.actions';
import { AppState } from '../../state/app.state';
import { selectIsLoggedIn } from '../../auth/state/auth.selector';

@Component({
  selector: 'app-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.scss',
})
export class Details implements OnInit {
  private route = inject(ActivatedRoute);
  private store = inject(Store<AppState>);

  selectedImage: string | null = null;

  // singleProducts$ = this.route.paramMap.pipe(
  //   switchMap((params) => {
  //     const id = params.get('id');
  //     return this.api.getOneProduct(id!);
  //   }),
  // );

  products$ = this.store.select(selectSelectedProduct);
  loading$ = this.store.select(selectLoading);

  ngOnInit() {
    this.route.paramMap.pipe(map((params) => params.get('id'))).subscribe((id) => {
      if (id) {
        this.store.dispatch(loadDetailsProductById({ id }));
      }
    });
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
