// import { inject, Injectable } from '@angular/core';
// import { ProductsService } from '../../../services/products.service';
// import { Actions, createEffect, ofType } from '@ngrx/effects';
// import { loadProducts, loadProductsError, loadProductsSuccess } from './home.actions';
// import { catchError, map, mergeMap, of } from 'rxjs';

// @Injectable()
// export class HomeEffects {
//   // private productsService = inject(ProductsService);
//   // private actions$ = inject(Actions);

//   constructor(
//     private actions$: Actions,
//     private productsService: ProductsService,
//   ) {}

//   loadProducts$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(loadProducts),
//       mergeMap((action) =>
//         this.productsService
//           .loadProducts()
//           .pipe(map((response) => loadProductsSuccess({ products: response.products }))),
//       ),
//       catchError((err) => of(loadProductsError({ error: 'load products failed' }))),
//     ),
//   );
// }

import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable } from '@angular/core';
import { ProductsService } from '../../../services/products.service';
import { loadProducts, loadProductsError, loadProductsSuccess } from './home.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class HomeEffects {
  constructor(
    private actions$: Actions,
    private productsService: ProductsService,
  ) {}

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      mergeMap(() =>
        this.productsService.loadProducts().pipe(
          map((response) => loadProductsSuccess({ products: response.products })),
          catchError(() => of(loadProductsError({ error: 'load products failed' }))),
        ),
      ),
    ),
  );
}
