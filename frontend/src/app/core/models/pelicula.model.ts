export type EstadoRegistro = 'PENDIENTE' | 'VISTA';

export interface Pelicula {
  id: number;
  codigoExterno: string | null;
  titulo: string;
  director: string;
  genero: string;
  duracionMin: number;
  anho: number;
}

export interface PeliculaRequest {
  codigoExterno: string | null;
  titulo: string;
  director: string;
  genero: string;
  duracionMin: number;
  anho: number;
}

export interface RegistroPelicula {
  id: number;
  usuarioId: number;
  nombreUsuario: string;
  peliculaId: number;
  tituloPelicula: string;
  generoPelicula: string;
  directorPelicula: string;
  estado: EstadoRegistro;
  puntuacion: number | null;
  favorito: boolean;
  resenha: string | null;
  fechaActualizacion: string;
}

export interface RegistroPeliculaRequest {
  usuarioId: number;
  peliculaId: number;
  estado: EstadoRegistro;
  puntuacion: number | null;
  favorito: boolean;
  resenha: string | null;
}