/*import { Routes } from '@angular/router';

export const routes: Routes = [];*/

import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'catalogo',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/catalogo/catalogo.component').then((m) => m.CatalogoComponent)
  },
  {
    path: 'mis-peliculas',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/registros/registros.component').then((m) => m.RegistrosComponent)
  },
  { path: '', redirectTo: '/catalogo', pathMatch: 'full' },
  { path: '**', redirectTo: '/catalogo' }
];
