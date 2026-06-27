import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Product } from '../../services/product.service';
import { HoverBgDirective } from '../../directives/hover-bg.directive';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, HoverBgDirective],
  templateUrl: './product-card.component.html',
  host: { class: 'slider-item' },
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() ordered = new EventEmitter<string>();

  private cartService = inject(CartService);

  order(): void {
    this.cartService.add(this.product.price);
    this.ordered.emit(this.product.name);
  }
}
