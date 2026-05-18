import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { NaturalsPage } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-navbar.component.html'
})
export class NaturalsNavbarComponent {
  currentPage = input.required<NaturalsPage>();
  scrolled = input(false);

  navigate = output<NaturalsPage>();
  openSearch = output<void>();
  toggleCart = output<void>();
}
