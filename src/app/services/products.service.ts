import { inject, Injectable } from '@angular/core';
import { AllProducts } from '../models/all-products';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private http = inject(HttpClient);

  loadProducts() {
    return this.http.get<{ products: AllProducts[] }>('https://dummyjson.com/products');
  }
}
