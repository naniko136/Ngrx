import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideState, provideStore } from '@ngrx/store';
import { homeReducer } from './pages/home/state/home.reducer';
import { provideEffects } from '@ngrx/effects';
import { HomeEffects } from './pages/home/state/home.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    // provideStore(),
    // provideState({ name: 'home', reducer: homeReducer }),
    provideStore({
      home: homeReducer,
    }),
    provideEffects([HomeEffects]),
    // provideStoreDevtools({ maxAge: 25, logOnly: false }),
  ],
};
