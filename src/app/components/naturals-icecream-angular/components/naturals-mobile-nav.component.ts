import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { NaturalsPage } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-mobile-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-mobile-nav.component.html'
})
export class NaturalsMobileNavComponent {
  currentPage = input.required<NaturalsPage>();
  navigate = output<NaturalsPage>();
}
