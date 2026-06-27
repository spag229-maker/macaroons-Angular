import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Directive({ selector: '[appHoverBg]', standalone: true })
export class HoverBgDirective implements OnInit {
  @Input() defaultBg = 'linear-gradient(to top, rgb(113, 8, 30) 0%, rgb(215, 72, 92) 100%)';
  @Input() hoverBg = 'linear-gradient(to bottom, rgb(113, 8, 30) 0%, rgb(215, 72, 92) 100%)';

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.el.nativeElement.style.backgroundImage = this.defaultBg;
  }

  @HostListener('mouseenter')
  onEnter(): void {
    this.el.nativeElement.style.backgroundImage = this.hoverBg;
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.el.nativeElement.style.backgroundImage = this.defaultBg;
  }
}
