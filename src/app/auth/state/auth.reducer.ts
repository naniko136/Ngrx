import { createReducer, on, State } from '@ngrx/store';
import { initialState } from './auth.state';
import {
  loginFailure,
  loginStart,
  loginSuccess,
  logout,
  register,
  registerFailure,
  registerSuccess,
} from './auth.actions';
// import { login, loginFailure, loginSuccess, logout } from './auth.actions';

export const authReducer = createReducer(
  initialState,
  on(loginStart, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(loginSuccess, (state, { token }) => ({
    ...state,
    loading: false,
    token,
    isLoggedIn: true,
  })),
  on(loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(register, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(registerSuccess, (state) => ({
    ...state,
    loading: false,
  })),
  on(registerFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(logout, () => ({
    ...initialState,
    token: null,
    isLoggedIn: false,
  })),
);
