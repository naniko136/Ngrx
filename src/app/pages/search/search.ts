import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { HomeState } from '../home/state/home.state';
import { setBrand, setCategory, setSearch } from '../home/state/home.actions';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { AppState } from '../../state/app.state';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search implements OnInit {
  private store = inject(Store<AppState>);

  search$ = new Subject<string>();

  ngOnInit(): void {
    this.search$.pipe(debounceTime(400), distinctUntilChanged()).subscribe((value) => {
      this.store.dispatch(setSearch({ search: value }));
    });
  }

  // onSearch(value: string) {
  //   this.store.dispatch(setSearch({ search: value }));
  // }

  onBrand(value: string) {
    this.store.dispatch(setBrand({ brand: value }));
  }

  onCategory(value: string) {
    this.store.dispatch(setCategory({ category: value }));
  }
}
