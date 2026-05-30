import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLinkActive, RouterLinkWithHref } from '@angular/router';
import { selectCartCount } from '../../pages/cart/state/cart.selector';
import { AppState } from '../../state/app.state';
import { selectIsLoggedIn } from '../../auth/state/auth.selector';
import { Store } from '@ngrx/store';
import { logout } from '../../auth/state/auth.actions';

@Component({
  selector: 'app-header',
  imports: [RouterLinkActive, CommonModule, RouterLinkWithHref],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private store = inject(Store<AppState>);

  count$ = this.store.select(selectCartCount);
  isLoggedIn$ = this.store.select(selectIsLoggedIn);

  logOut() {
    this.store.dispatch(logout());
  }
}
