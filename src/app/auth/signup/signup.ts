import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../state/app.state';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { register } from '../state/auth.actions';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  private store = inject(Store<AppState>);

  registerForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    age: new FormControl(0, [Validators.required, Validators.min(18)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    address: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required, Validators.pattern(/^\+9955\d{8}$/)]),
    zipcode: new FormControl('', [Validators.required, Validators.pattern(/^\d{4}$/)]),
    avatar: new FormControl('', [Validators.required]),
    gender: new FormControl('', [Validators.required]),
  });

  onRegisterSubmit() {
    if (!this.registerForm.valid) {
      return;
    }

    const data = this.registerForm.value;

    this.store.dispatch(
      register({
        data: {
          firstName: data.firstName!,
          lastName: data.lastName!,
          age: data.age!,
          email: data.email!,
          password: data.password!,
          address: data.address!,
          phone: data.phone!,
          zipcode: data.zipcode!,
          avatar: data.avatar!,
          gender: data.gender! as 'MALE' | 'FEMALE',
        },
      }),
    );
  }
}
