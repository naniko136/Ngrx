import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { HomeState } from './state/home.state';
import { selectError, selectLoading, selectProducts } from './state/home.selector';
import { loadProducts } from './state/home.actions';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private store = inject(Store<{ home: HomeState }>);

  products$ = this.store.select(selectProducts);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  ngOnInit(): void {
    this.store.dispatch(loadProducts());
  }
}
