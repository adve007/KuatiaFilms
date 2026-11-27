/*import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}*/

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
      <div class="brand">CineTracker</div>
      <div class="nav-links">
        <a routerLink="/catalogo" routerLinkActive="active">Catálogo</a>
        <a routerLink="/mis-peliculas" routerLinkActive="active">Mis Películas y Recomendaciones</a>
      </div>
      <div class="user-info">
        <span>{{ authService.obtenerSesion()?.nombreUsuario }} ({{ authService.obtenerRol() }})</span>
        <button type="button" (click)="cerrarSesion()">Salir</button>
      </div>
    </nav>
    <router-outlet />
  `,
  styles: [`
    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
      padding: 0.85rem 1.5rem;
      background: #1e293b;
      color: #f8fafc;
      border-bottom: 1px solid #334155;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .brand { font-weight: 700; font-size: 1.1rem; }
    .nav-links { display: flex; gap: 1rem; }
    .nav-links a {
      color: #cbd5e1;
      text-decoration: none;
      padding: 0.4rem 0.75rem;
      border-radius: 6px;
    }
    .nav-links a.active {
      background: #2563eb;
      color: #fff;
    }
    .user-info { display: flex; align-items: center; gap: 0.75rem; font-size: 0.88rem; }
    .user-info button {
      padding: 0.35rem 0.7rem;
      border: 1px solid #475569;
      background: transparent;
      color: #f8fafc;
      border-radius: 6px;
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
