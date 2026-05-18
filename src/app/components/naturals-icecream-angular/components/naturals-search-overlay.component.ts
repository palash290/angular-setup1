import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuItem } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-search-overlay',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './naturals-search-overlay.component.html'
})
export class NaturalsSearchOverlayComponent {
  isOpen = input(false);
  query = input('');
  results = input<MenuItem[]>([]);

  queryChange = output<string>();
  close = output<void>();
  closeOnBackdrop = output<MouseEvent>();
  selectCategory = output<string>();
  getCategoryLabel = input.required<(cat: string) => string>();
}
