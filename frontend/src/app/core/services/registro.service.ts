import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Pelicula, RegistroPelicula, RegistroPeliculaRequest } from '../models/pelicula.model';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/registros`;

  listar(usuarioId?: number): Observable<RegistroPelicula[]> {
    let params = new HttpParams();
    if (usuarioId !== undefined) {
      params = params.set('usuarioId', usuarioId.toString());
    }
    return this.http.get<RegistroPelicula[]>(this.url, { params });
  }

  crear(payload: RegistroPeliculaRequest): Observable<RegistroPelicula> {
    return this.http.post<RegistroPelicula>(this.url, payload);
  }

  actualizar(id: number, payload: RegistroPeliculaRequest): Observable<RegistroPelicula> {
    return this.http.put<RegistroPelicula>(`${this.url}/${id}`, payload);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  obtenerRecomendaciones(usuarioId: number): Observable<Pelicula[]> {
    const params = new HttpParams().set('usuarioId', usuarioId.toString());
    return this.http.get<Pelicula[]>(`${this.url}/recomendaciones`, { params });
  }
}