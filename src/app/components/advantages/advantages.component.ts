import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TruncatePipe } from '../../pipes/truncate.pipe';

export interface Advantage {
  title: string;
  description: string;
}

@Component({
  selector: 'app-advantages',
  standalone: true,
  imports: [CommonModule, TruncatePipe],
  templateUrl: './advantages.component.html',
})
export class AdvantagesComponent {
  @Input() advantages: Advantage[] = [];
}
