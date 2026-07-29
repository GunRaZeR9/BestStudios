import { Routes } from '@angular/router';

/**
 * `animIndex` drives the direction of the page slide: increasing = forward,
 * decreasing = back. It follows the topbar order. Legal pages share one index
 * so jumping to them from anywhere does not produce a misleading direction.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    data: { animIndex: 0 },
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'despre',
    data: { animIndex: 1 },
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'studio',
    data: { animIndex: 2 },
    loadComponent: () => import('./pages/studio/studio.component').then((m) => m.StudioComponent),
  },
  {
    path: 'training',
    data: { animIndex: 3 },
    loadComponent: () =>
      import('./pages/training/training.component').then((m) => m.TrainingComponent),
  },
  {
    path: 'testimoniale',
    data: { animIndex: 4 },
    loadComponent: () =>
      import('./pages/testimonials/testimonials.component').then((m) => m.TestimonialsComponent),
  },
  {
    path: 'contact',
    data: { animIndex: 5 },
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'politica-cookies',
    data: { animIndex: 6, legalKey: 'cookies' },
    loadComponent: () => import('./pages/legal/legal.component').then((m) => m.LegalComponent),
  },
  {
    path: 'gdpr',
    data: { animIndex: 6, legalKey: 'gdpr' },
    loadComponent: () => import('./pages/legal/legal.component').then((m) => m.LegalComponent),
  },
  {
    path: 'termeni-conditii',
    data: { animIndex: 6, legalKey: 'terms' },
    loadComponent: () => import('./pages/legal/legal.component').then((m) => m.LegalComponent),
  },
  { path: '**', redirectTo: '' },
];
