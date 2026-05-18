import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { GalleryItem } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-gallery-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-gallery-page.component.html'
})
export class NaturalsGalleryPageComponent {
  galleryItems = input<GalleryItem[]>([]);
}
