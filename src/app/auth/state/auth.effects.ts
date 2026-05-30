import { ILoginRequest } from './../../models/all-products';
import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import {
  loginFailure,
  loginStart,
  loginSuccess,
  logout,
  register,
  registerFailure,
  registerSuccess,
} from './auth.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { clearCart } from '../../pages/cart/state/cart.actions';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loginStart),
      switchMap(({ data }) =>
        this.authService.signIn(data.email, data.password).pipe(
          map((res) =>
            loginSuccess({
              token: res.access_token,
              user: { refresh_token: res.refresh_token, access_token: res.access_token },
            }),
          ),
          catchError((err) => of(loginFailure({ error: 'Login failed' }))),
        ),
      ),
    ),
  );

  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(loginSuccess),
        tap(({ token }) => {
          localStorage.setItem('token', token);
          this.router.navigate(['/']);
        }),
      ),
    { dispatch: false },
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(logout),
      tap(() => {
        localStorage.removeItem('token');
        this.router.navigate(['/log-in']);
      }),
      map(() => clearCart()),
    ),
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(register),
      switchMap(({ data }) =>
        this.authService.register(data).pipe(
          map((res) => registerSuccess()),
          catchError((err) =>
            of(registerFailure({ error: err.eror?.message || 'registerfailed' })),
          ),
        ),
      ),
    ),
  );

  registerSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(registerSuccess),
        tap(() => {
          this.router.navigate(['/log-in']);
        }),
      ),
    { dispatch: false },
  );
}
