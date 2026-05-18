import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MenuItem } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-menu-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-menu-page.component.html'
})
export class NaturalsMenuPageComponent {
  selectedCategory = input.required<string>();
  menuItems = input<MenuItem[]>([]);
  favouriteIds = input.required<Set<number>>();
  getCategoryLabel = input.required<(cat: string) => string>();

  filterCategory = output<string>();
  toggleFav = output<{ id: number; event: Event }>();
  addToCart = output<{ emoji: string; name: string; price: string; event: Event }>();
}
