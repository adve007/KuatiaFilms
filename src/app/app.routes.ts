import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/auth/login.component';
import { CatalogoComponent } from './features/catalogo/catalogo.component';
import { MisPeliculasComponent } from './features/seguimiento/mis-peliculas.component';
import { PendientesComponent } from './features/seguimiento/pendientes.component';
import { DiarioComponent } from './features/seguimiento/diario.component';
import { RecomendacionesComponent } from './features/seguimiento/recomendaciones.component';

export const routes: Routes = [
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'catalogo', component: CatalogoComponent, canActivate: [authGuard] },
  { path: 'mis-peliculas', component: MisPeliculasComponent, canActivate: [authGuard] },
  { path: 'pendientes', component: PendientesComponent, canActivate: [authGuard] },
  { path: 'diario', component: DiarioComponent, canActivate: [authGuard] },
  { path: 'recomendaciones', component: RecomendacionesComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'catalogo' }
];