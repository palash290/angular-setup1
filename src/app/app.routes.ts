import { Routes } from '@angular/router';

export const routes: Routes = [
      {
            path: '',
            loadComponent: () => import('./components/naturals-icecream-angular/naturals-icecream.component').then(m => m.NaturalsIcecreamComponent)
      },
];
