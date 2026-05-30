import { inject, Injectable } from '@angular/core';
import { ProductsService } from '../../../services/products.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
  loadDetailsProductById,
  loadDetailsProductError,
  loadDetailsProductSuccess,
} from './details.action';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';

@Injectable()
export class DetailsEffects {
  private productsService = inject(ProductsService);
  private actions$ = inject(Actions);

  loadProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadDetailsProductById),
      switchMap((action) =>
        this.productsService.getOneProduct(action.id).pipe(
          map((response) => loadDetailsProductSuccess({ product: response })),
          catchError(() => of(loadDetailsProductError({ error: 'load products failed' }))),
        ),
      ),
    ),
  );
}
