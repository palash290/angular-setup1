import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { ReviewItem } from '../naturals-icecream.models';

@Component({
  selector: 'app-naturals-reviews-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './naturals-reviews-page.component.html'
})
export class NaturalsReviewsPageComponent {
  reviews = input<ReviewItem[]>([]);
  totalReviewsCount = input(0);
  fiveStarReviewsCount = input(0);
  outletsCount = input(0);
  yearsCount = input(0);
}
