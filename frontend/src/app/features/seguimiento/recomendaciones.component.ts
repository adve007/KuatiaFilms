import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pelicula, EstadoRegistro } from '../../core/models/pelicula.model';
import { RegistroService } from '../../core/services/registro.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-recomendaciones',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Recomendaciones</h1>
      <p class="muted">Sugerencias basadas en tus películas vistas, favoritas o mejor puntuadas.</p>

      <div class="mensaje ok" *ngIf="mensajeExito">{{ mensajeExito }}</div>
      <div class="mensaje error" *ngIf="mensajeError">{{ mensajeError }}</div>

      <p class="muted" *ngIf="cargando">Calculando recomendaciones...</p>

      <div class="cards-grid" *ngIf="!cargando">
        <article class="card" *ngFor="let p of recomendaciones">
          <div>
            <span class="muted">{{ p.anho }} · {{ p.duracionMin }} min</span>
            <h3>{{ p.titulo }}</h3>
            <p class="muted">Director: <strong>{{ p.director }}</strong></p>
            <p class="muted">Género: {{ p.genero }}</p>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-secondary" (click)="registrar(p, 'PENDIENTE')">Pendiente</button>
            <button type="button" class="btn-primary" (click)="registrar(p, 'VISTA')">Marcar vista</button>
          </div>
        </article>

        <p class="muted" *ngIf="recomendaciones.length === 0">
          No hay recomendaciones disponibles por el momento.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1100px; margin: 0 auto; padding: 1.5rem; color: #f8fafc; font-family: system-ui, sans-serif; }
    h1 { margin: 0 0 0.25rem; font-size: 1.6rem; }
    h3 { margin: 0.4rem 0; font-size: 1.1rem; }
    .muted { color: #94a3b8; font-size: 0.88rem; margin: 0.2rem 0; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 1rem; margin-top: 1.25rem; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; display: flex; flex-direction: column; justify-content: space-between; }
    .card-actions { display: flex; gap: 0.5rem; margin-top: 0.85rem; }
    button { flex: 1; cursor: pointer; border-radius: 7px; border: none; padding: 0.5rem 0.7rem; font-size: 0.85rem; }
    .btn-primary { background: #2563eb; color: #fff; font-weight: 600; }
    .btn-secondary { background: #334155; color: #f8fafc; }
    .mensaje { padding: 0.7rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem; }
    .mensaje.ok { background: rgba(22, 163, 74, 0.18); border: 1px solid #22c55e; color: #bbf7d0; }
    .mensaje.error { background: rgba(239, 68, 68, 0.18); border: 1px solid #ef4444; color: #fecaca; }
  `]
})
export class RecomendacionesComponent implements OnInit {
  private readonly registroService = inject(RegistroService);
  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);

  recomendaciones: Pelicula[] = [];
  cargando = false;
  mensajeExito = '';
  mensajeError = '';

  ngOnInit(): void {
    this.cargarRecomendaciones();
  }

  cargarRecomendaciones(): void {
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) return;
    this.cargando = true;
    this.registroService.obtenerRecomendaciones(usuarioId).subscribe({
      next: (data: Pelicula[]) => {
        this.recomendaciones = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => {
        const errorObj = err as { error?: { message?: string } };
        this.cargando = false;
        this.mensajeError = errorObj?.error?.message || 'Error al cargar recomendaciones.';
        this.cdr.detectChanges();
      }
    });
  }

  registrar(pelicula: Pelicula, estado: EstadoRegistro): void {
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) return;
    this.registroService.crear({
      usuarioId,
      peliculaId: pelicula.id,
      estado,
      puntuacion: null,
      favorito: false,
      resenha: null
    }).subscribe({
      next: () => {
        this.mensajeExito = `"${pelicula.titulo}" agregada como ${estado}.`;
        this.cargarRecomendaciones();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo registrar la película.';
        this.cdr.detectChanges();
      }
    });
  }
}