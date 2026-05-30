import { inject, Injectable } from '@angular/core';
import { ProductsService } from '../../../services/products.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { loadProducts, loadProductsError, loadProductsSuccess } from './home.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class HomeEffects {
  private productsService = inject(ProductsService);
  private actions$ = inject(Actions);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      mergeMap((action) =>
        this.productsService
          .loadProducts()
          .pipe(map((response) => loadProductsSuccess({ products: response.products }))),
      ),
      catchError((err) => of(loadProductsError({ error: 'load products failed' }))),
    ),
  );
}
