import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar" *ngIf="authService.estaAutenticado()">
      <div class="brand">KuatiaFilms</div>
      <div class="nav-links">
        <a routerLink="/catalogo" routerLinkActive="active">Catálogo</a>
        <a routerLink="/mis-peliculas" routerLinkActive="active">Mis Películas</a>
        <a routerLink="/pendientes" routerLinkActive="active">Pendientes</a>
        <a routerLink="/diario" routerLinkActive="active">Diario</a>
        <a routerLink="/recomendaciones" routerLinkActive="active">Recomendaciones</a>
      </div>
      <div class="user-section">
        <span class="user-badge" *ngIf="authService.obtenerNombreUsuario()">
          {{ authService.obtenerNombreUsuario() }}
        </span>
        <span class="role-badge" *ngIf="authService.obtenerRol()">
          {{ authService.obtenerRol() }}
        </span>
        <button type="button" class="btn-logout" (click)="cerrarSesion()">Salir</button>
      </div>
    </nav>
    <main>
      <router-outlet />
    </main>
  `,
  styles: [`
    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
      padding: 0.85rem 1.5rem;
      background: #0f172a;
      border-bottom: 1px solid #334155;
      color: #f8fafc;
    }
    .brand { font-weight: 700; font-size: 1.1rem; }
    .nav-links { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .nav-links a {
      color: #cbd5e1;
      text-decoration: none;
      padding: 0.45rem 0.75rem;
      border-radius: 7px;
      font-size: 0.9rem;
    }
    .nav-links a.active {
      background: #2563eb;
      color: #fff;
    }
    .user-section {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .user-badge {
      font-size: 0.88rem;
      font-weight: 600;
      color: #f8fafc;
    }
    .role-badge {
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      background: rgba(37, 99, 235, 0.22);
      color: #93c5fd;
      border: 1px solid #3b82f6;
    }
    .btn-logout {
      background: #334155;
      color: #f8fafc;
      border: none;
      padding: 0.45rem 0.85rem;
      border-radius: 7px;
      cursor: pointer;
    }
  `]
})
export class App {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  cerrarSesion(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}