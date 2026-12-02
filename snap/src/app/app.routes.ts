import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'view-photos',
    loadComponent: () =>
      import('./view-photos/view-photos.component')
        .then((m) => m.ViewPhotosComponent)
      
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];