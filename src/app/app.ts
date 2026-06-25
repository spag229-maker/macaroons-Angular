import { Component, HostListener, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Advantage { title: string; description: string; }
interface Product { image: string; name: string; quantity: string; price: string; }

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  phone = '+375 (29) 368-98-68';
  instagramLink = 'https://www.instagram.com/macaroons/';
  showPresent = true;

  selectedProduct = '';
  customerName = '';
  customerPhone = '';
  orderSuccess = false;
  currentYear = new Date().getFullYear();
  menuOpen = false;

  advantages: Advantage[] = [
    { title: 'Лучшие продукты', description: 'Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты, ароматизаторы и красители.' },
    { title: 'Много вкусов', description: 'Наша задача – предоставить вам широкое разнобразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок.' },
    { title: 'Бисквитное тесто', description: 'Все пирожные готовятся на бисквитном тесте с качественным сливочным маслом 82,5%. В составе нет маргарина и дрожжей!' },
    { title: 'Честный продукт', description: 'Вкус, качество и безопасность наших пирогов подтверждена декларацией о соответствии, которую мы получили 22.06.2016 г.' }
  ];

  products: Product[] = [
    { image: 'assets/images/1.png', name: 'Макарун с малиной',  quantity: '1 шт.', price: '1.70 руб.' },
    { image: 'assets/images/4.png', name: 'Макарун с манго',    quantity: '1 шт.', price: '1.70 руб.' },
    { image: 'assets/images/5.png', name: 'Пирог с ванилью',    quantity: '1 шт.', price: '1.70 руб.' },
    { image: 'assets/images/7.png', name: 'Пирог с фисташками', quantity: '1 шт.', price: '1.70 руб.' }
  ];

  readonly CARD_GAP = 20;
  slidesVisible = 4;
  cardWidth = 255;
  slideIndex = this.products.length;
  transitionEnabled = true;

  get renderedProducts(): Product[] {
    return [...this.products, ...this.products, ...this.products];
  }

  get trackStyle() {
    const offset = this.slideIndex * (this.cardWidth + this.CARD_GAP);
    return {
      transform: `translateX(-${offset}px)`,
      transition: this.transitionEnabled ? 'transform 0.35s ease' : 'none'
    };
  }

  get itemStyle() {
    return { width: `${this.cardWidth}px` };
  }

  nextSlide(): void { this.slideIndex++; }
  prevSlide(): void { this.slideIndex--; }

  onTransitionEnd(): void {
    const len = this.products.length;
    let jumped = false;
    if (this.slideIndex >= 2 * len) { this.slideIndex -= len; jumped = true; }
    else if (this.slideIndex < len)  { this.slideIndex += len; jumped = true; }
    if (jumped) {
      this.transitionEnabled = false;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        this.transitionEnabled = true;
      }));
    }
  }

  ngAfterViewInit(): void {
    this.recalculate();
  }

  @HostListener('window:resize')
  recalculate(): void {
    const w = window.innerWidth;
    const prev = this.slidesVisible;

    if (w < 790)       this.slidesVisible = 1;
    else if (w < 991)  this.slidesVisible = 2;
    else if (w < 1230) this.slidesVisible = 3;
    else               this.slidesVisible = 4;

    if (prev !== this.slidesVisible) {
      this.transitionEnabled = false;
      this.slideIndex = this.products.length;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        this.transitionEnabled = true;
      }));
    }

    const viewport = document.querySelector('.slider-viewport') as HTMLElement;
    if (viewport) {
      const vw = viewport.clientWidth;
      this.cardWidth = (vw - this.CARD_GAP * (this.slidesVisible - 1)) / this.slidesVisible;
    }
  }

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    this.menuOpen = false;
  }

  orderProduct(name: string): void {
    this.selectedProduct = name.toUpperCase();
    this.scrollTo('order-form');
  }

  toggleMenu(): void { this.menuOpen = !this.menuOpen; }

  submitOrder(event: Event): void {
    event.preventDefault();
    if (!this.selectedProduct || !this.customerName || !this.customerPhone) return;
    const formData = new FormData();
    formData.append('product', this.selectedProduct);
    formData.append('name', this.customerName);
    formData.append('phone', this.customerPhone);
    fetch('https://testologia.ru/checkout', { method: 'POST', body: formData })
      .then(r => r.json())
      .then((data: { success: boolean }) => {
        if (data.success) {
          this.orderSuccess = true;
          this.selectedProduct = '';
          this.customerName = '';
          this.customerPhone = '';
          setTimeout(() => { this.orderSuccess = false; }, 4000);
        } else {
          alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ');
        }
      })
      .catch(() => alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ'));
  }
}
