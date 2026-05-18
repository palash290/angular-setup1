import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, input, output } from '@angular/core';
import { MenuItem, NaturalsPage, ReviewItem, SeasonalItem } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-home-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-home-page.component.html'
})
export class NaturalsHomePageComponent {
  @ViewChild('flavorsTrack') private flavorsTrack?: ElementRef<HTMLDivElement>;

  menuItems = input<MenuItem[]>([]);
  reviews = input<ReviewItem[]>([]);
  seasonalItems = input<SeasonalItem[]>([]);

  navigate = output<NaturalsPage>();
  toggleCart = output<void>();
  addToCart = output<{ emoji: string; name: string; price: string }>();

  scrollFlavors(direction: 'prev' | 'next'): void {
    const track = this.flavorsTrack?.nativeElement;
    if (!track) {
      return;
    }

    const firstCard = track.querySelector<HTMLElement>('.flavor-card');
    const cardWidth = firstCard?.offsetWidth ?? 220;
    const gap = 20;
    const scrollAmount = (cardWidth + gap) * 2;

    track.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });
  }
}
