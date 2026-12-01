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
  { path: 'login', component: LoginComponent, title: 'Iniciar sesión • KuatiaFilms' },
  { path: 'catalogo', component: CatalogoComponent, canActivate: [authGuard], title: 'Catálogo • KuatiaFilms' },
  { path: 'mis-peliculas', component: MisPeliculasComponent, canActivate: [authGuard], title: 'Mis Películas • KuatiaFilms' },
  { path: 'pendientes', component: PendientesComponent, canActivate: [authGuard], title: 'Pendientes • KuatiaFilms' },
  { path: 'diario', component: DiarioComponent, canActivate: [authGuard], title: 'Diario • KuatiaFilms' },
  { path: 'recomendaciones', component: RecomendacionesComponent, canActivate: [authGuard], title: 'Recomendaciones • KuatiaFilms' },
  { path: '**', redirectTo: 'catalogo' }
];