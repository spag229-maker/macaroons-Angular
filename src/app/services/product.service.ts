import { Injectable } from '@angular/core';

export interface Product {
  image: string;
  name: string;
  quantity: string;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  getProducts(): Product[] {
    return [
      { image: 'assets/images/1.png', name: 'Макарун с малиной',  quantity: '1 шт.', price: 1.70 },
      { image: 'assets/images/4.png', name: 'Макарун с манго',    quantity: '1 шт.', price: 1.70 },
      { image: 'assets/images/5.png', name: 'Пирог с ванилью',    quantity: '1 шт.', price: 1.70 },
      { image: 'assets/images/7.png', name: 'Пирог с фисташками', quantity: '1 шт.', price: 1.70 },
    ];
  }
}
