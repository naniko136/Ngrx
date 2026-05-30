import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideState, provideStore } from '@ngrx/store';
import { homeReducer } from './pages/home/state/home.reducer';
import { provideEffects } from '@ngrx/effects';
import { HomeEffects } from './pages/home/state/home.effects';
import { DetailsEffects } from './pages/details/state/details.effects';
import { detailsReducer } from './pages/details/state/details.reducer';
import { cartReducer } from './pages/cart/state/cart.reducer';
import { AppReducer } from './state/app.state';
import { AuthEffects } from './auth/state/auth.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideStore(AppReducer),
    provideEffects([HomeEffects, DetailsEffects, AuthEffects]),
  ],
};
