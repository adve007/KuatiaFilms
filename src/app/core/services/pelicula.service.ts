import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Pelicula, PeliculaRequest } from '../models/pelicula.model';

@Injectable({
  providedIn: 'root'
})
export class PeliculaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/peliculas`;

  listar(): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(this.url);
  }

  obtenerPorId(id: number): Observable<Pelicula> {
    return this.http.get<Pelicula>(`${this.url}/${id}`);
  }

  crear(payload: PeliculaRequest): Observable<Pelicula> {
    return this.http.post<Pelicula>(this.url, payload);
  }

  actualizar(id: number, payload: PeliculaRequest): Observable<Pelicula> {
    return this.http.put<Pelicula>(`${this.url}/${id}`, payload);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}