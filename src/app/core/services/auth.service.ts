import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegistroUsuarioRequest, RolUsuario } from '../models/auth.model';

const STORAGE_KEY = 'cine_auth_session';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly authUrl = `${environment.apiUrl}/auth`;

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.authUrl}/login`, credentials).pipe(
      tap((res) => this.guardarSesion(res))
    );
  }

  registro(data: RegistroUsuarioRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.authUrl}/register`, data).pipe(
      tap((res) => this.guardarSesion(res))
    );
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  obtenerSesion(): AuthResponse | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as AuthResponse;
    } catch {
      return null;
    }
  }

  obtenerToken(): string | null {
    return this.obtenerSesion()?.token ?? null;
  }

  estaAutenticado(): boolean {
    return Boolean(this.obtenerToken());
  }

  obtenerRol(): RolUsuario | null {
    return this.obtenerSesion()?.rol ?? null;
  }

  obtenerNombreUsuario(): string | null {
    const sesion = this.obtenerSesion() as (AuthResponse & { nombreUsuario?: string; username?: string }) | null;
    return sesion?.nombreUsuario ?? sesion?.username ?? null;
  }

  esAdmin(): boolean {
    return this.obtenerRol() === 'ADMIN';
  }

  obtenerUsuarioId(): number | null {
    return this.obtenerSesion()?.usuarioId ?? null;
  }

  private guardarSesion(res: AuthResponse): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(res));
  }
}