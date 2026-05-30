import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '../../state/app.state';
import { RouterLink } from '@angular/router';
import { loginStart } from '../state/auth.actions';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private store = inject(Store<AppState>);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  onLogInSubmit() {
    if (!this.loginForm.valid) {
      return;
    }
    const data = this.loginForm.value;

    this.store.dispatch(
      loginStart({
        data: {
          email: data.email!,
          password: data.password!,
        },
      }),
    );
  }
}
