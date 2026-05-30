import { inject, Injectable } from '@angular/core';
import { AllProducts, product } from '../models/all-products';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private http = inject(HttpClient);

  loadProducts() {
    return this.http.get<{ products: AllProducts[] }>('https://dummyjson.com/products');
  }

  getOneProduct(id: string) {
    return this.http.get<product>(`https://dummyjson.com/products/${id}`);
  }
}
