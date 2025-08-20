import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'time-converter',
    loadComponent: () =>
      import('@/pages/time-converter').then((m) => m.TimeConverterPage),
  },
];
