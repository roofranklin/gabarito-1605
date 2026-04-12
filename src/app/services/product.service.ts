import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductService {

  // Injetando o HttpClient
  http = inject(HttpClient);

  // A URL oficial da API que vamos consumir
  apiUrl = 'https://dummyjson.com/products';

  getProducts(): any {
    // Faz um pedido do tipo GET e retorna o Observable
    return this.http.get<any[]>(this.apiUrl);
  }

  getProductById(id: number): any {
    // Busca um produto específico pelo ID
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

}