import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>CineTracker</h2>
        <p class="subtitle">
          {{ modoRegistro ? 'Crea tu cuenta para gestionar películas' : 'Inicia sesión para continuar' }}
        </p>

        <div class="tabs">
          <button type="button" [class.active]="!modoRegistro" (click)="cambiarModo(false)">
            Iniciar sesión
          </button>
          <button type="button" [class.active]="modoRegistro" (click)="cambiarModo(true)">
            Registrarse
          </button>
        </div>

        <form *ngIf="!modoRegistro" (ngSubmit)="onLogin()">
          <label>
            Nombre de usuario o correo
            <input
              type="text"
              name="nombreUsuario"
              [(ngModel)]="loginForm.nombreUsuario"
              required
              placeholder="ej. user1"
            />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              name="password"
              [(ngModel)]="loginForm.password"
              required
              placeholder="••••••••"
            />
          </label>

          <button type="submit" class="btn-primary" [disabled]="cargando">
            {{ cargando ? 'Ingresando...' : 'Entrar' }}
          </button>
        </form>

        <form *ngIf="modoRegistro" (ngSubmit)="onRegistro()">
          <label>
            Nombre completo
            <input
              type="text"
              name="nombre"
              [(ngModel)]="registroForm.nombre"
              required
              placeholder="Tu nombre"
            />
          </label>

          <label>
            Nombre de usuario
            <input
              type="text"
              name="regNombreUsuario"
              [(ngModel)]="registroForm.nombreUsuario"
              required
              placeholder="ej. cinemafan"
            />
          </label>

          <label>
            Correo electrónico
            <input
              type="email"
              name="email"
              [(ngModel)]="registroForm.email"
              required
              placeholder="correo@ejemplo.com"
            />
          </label>

          <label>
            Contraseña (mín. 6 caracteres)
            <input
              type="password"
              name="regPassword"
              [(ngModel)]="registroForm.password"
              required
              minlength="6"
              placeholder="••••••••"
            />
          </label>

          <button type="submit" class="btn-primary" [disabled]="cargando">
            {{ cargando ? 'Registrando...' : 'Crear cuenta' }}
          </button>
        </form>

        <p class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0f172a;
      padding: 1rem;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .auth-card {
      width: 100%;
      max-width: 400px;
      background: #1e293b;
      color: #f8fafc;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
    }
    h2 { margin: 0 0 0.25rem; }
    .subtitle { color: #94a3b8; margin: 0 0 1.25rem; font-size: 0.9rem; }
    .tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
      margin-bottom: 1.25rem;
    }
    .tabs button {
      padding: 0.55rem;
      border: 1px solid #334155;
      background: #0f172a;
      color: #cbd5e1;
      border-radius: 8px;
      cursor: pointer;
    }
    .tabs button.active {
      background: #2563eb;
      border-color: #2563eb;
      color: #fff;
      font-weight: 600;
    }
    form { display: flex; flex-direction: column; gap: 0.9rem; }
    label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.88rem; color: #e2e8f0; }
    input {
      padding: 0.65rem 0.75rem;
      border-radius: 8px;
      border: 1px solid #475569;
      background: #0f172a;
      color: #fff;
      font-size: 0.95rem;
    }
    .btn-primary {
      margin-top: 0.4rem;
      padding: 0.75rem;
      border: none;
      border-radius: 8px;
      background: #2563eb;
      color: #fff;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
    }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .error-msg {
      margin-top: 1rem;
      padding: 0.65rem;
      border-radius: 8px;
      background: rgba(239, 68, 68, 0.15);
      border: 1px solid #ef4444;
      color: #fca5a5;
      font-size: 0.88rem;
    }
  `]
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  modoRegistro = false;
  cargando = false;
  errorMsg = '';

  loginForm = {
    nombreUsuario: '',
    password: ''
  };

  registroForm = {
    nombre: '',
    nombreUsuario: '',
    email: '',
    password: ''
  };

  cambiarModo(registro: boolean): void {
    this.modoRegistro = registro;
    this.errorMsg = '';
  }

  onLogin(): void {
    this.errorMsg = '';
    this.cargando = true;
    this.authService.login(this.loginForm).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/catalogo']);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMsg = err?.error?.message || 'Credenciales inválidas o error de conexión';
      }
    });
  }

  onRegistro(): void {
    this.errorMsg = '';
    this.cargando = true;
    this.authService.registro(this.registroForm).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/catalogo']);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMsg = err?.error?.message || 'No se pudo completar el registro';
      }
    });
  }
}