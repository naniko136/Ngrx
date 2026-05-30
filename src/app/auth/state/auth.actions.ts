import { createAction, props } from '@ngrx/store';
import { ILoginRequest, IRegisterRequest, User } from '../../models/all-products';

export const loginStart = createAction('[Auth] Login', props<{ data: ILoginRequest }>());

export const loginSuccess = createAction('[Auth] Login Success', props<{ token: string, user:User }>());

export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());

export const register = createAction('[Auth] Register', props<{ data: IRegisterRequest }>());

export const registerSuccess = createAction('[Auth] Register Success');

export const registerFailure = createAction('[Auth] Register Failure', props<{ error: string }>());

export const logout = createAction('[Auth] Logout');
