import { authReducer } from '../auth/state/auth.reducer';
import { AuthState } from '../auth/state/auth.state';
import { cartReducer } from '../pages/cart/state/cart.reducer';
import { cartState } from '../pages/cart/state/cart.state';
import { detailsReducer } from '../pages/details/state/details.reducer';
import { detailsState } from '../pages/details/state/details.state';
import { homeReducer } from '../pages/home/state/home.reducer';
import { HomeState } from '../pages/home/state/home.state';

export interface AppState {
  home: HomeState;
  details: detailsState;
  cart: cartState;
  auth: AuthState;
}

export const AppReducer = {
  home: homeReducer,
  details: detailsReducer,
  cart: cartReducer,
  auth: authReducer,
};
