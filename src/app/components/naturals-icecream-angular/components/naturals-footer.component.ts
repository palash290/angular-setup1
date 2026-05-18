import { CommonModule } from '@angular/common';
import { Component, output } from '@angular/core';
import { NaturalsPage } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-footer.component.html'
})
export class NaturalsFooterComponent {
  navigate = output<NaturalsPage>();
}
