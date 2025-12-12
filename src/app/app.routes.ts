
// ============================================
// app.routes.ts
// ============================================
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'politicas',
    loadComponent: () => import('./components/policies/policies.component').then(m => m.PoliciesComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
