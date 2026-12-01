export type RolUsuario = 'USUARIO' | 'ADMIN';

export interface LoginRequest {
  nombreUsuario: string;
  password: string;
}

export interface RegistroUsuarioRequest {
  nombre: string;
  nombreUsuario: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  tipo: string;
  usuarioId: number;
  nombreUsuario: string;
  nombre: string;
  rol: RolUsuario;
}