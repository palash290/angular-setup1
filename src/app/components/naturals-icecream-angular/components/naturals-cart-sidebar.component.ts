import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { CartItem } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-cart-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-cart-sidebar.component.html'
})
export class NaturalsCartSidebarComponent {
  isOpen = input(false);
  cartItems = input<CartItem[]>([]);
  cartTotal = input(0);

  toggleCart = output<void>();
  changeQty = output<{ idx: number; delta: number }>();
  placeOrder = output<void>();
}
