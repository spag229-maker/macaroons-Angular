import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  count = 0;
  total = 0;

  add(price: number): void {
    this.count++;
    this.total += price;
  }
}
