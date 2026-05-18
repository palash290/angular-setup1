import { CommonModule } from '@angular/common';
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-naturals-contact-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-contact-page.component.html'
})
export class NaturalsContactPageComponent {
  sendMessage = output<void>();
}
