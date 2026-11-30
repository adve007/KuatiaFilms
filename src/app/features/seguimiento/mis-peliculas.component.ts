import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegistroPelicula, RegistroPeliculaRequest } from '../../core/models/pelicula.model';
import { RegistroService } from '../../core/services/registro.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-mis-peliculas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="header-row">
        <div>
          <h1>Mis Películas ({{ registrosVistos.length }})</h1>
          <p class="muted">Películas marcadas como vistas, con calificación, favorito y reseña.</p>
        </div>
      </div>

      <div class="mensaje ok" *ngIf="mensajeExito">{{ mensajeExito }}</div>
      <div class="mensaje error" *ngIf="mensajeError">{{ mensajeError }}</div>

      <section class="filters panel">
        <select [(ngModel)]="filtroGenero">
          <option value="">Todos los géneros</option>
          <option *ngFor="let g of generosDisponibles" [value]="g">{{ g }}</option>
        </select>

        <select [(ngModel)]="filtroDirector">
          <option value="">Todos los directores</option>
          <option *ngFor="let d of directoresDisponibles" [value]="d">{{ d }}</option>
        </select>

        <select [(ngModel)]="ordenSeleccionado">
          <option value="alfabetico-asc">Alfabético (A → Z)</option>
          <option value="alfabetico-desc">Alfabético (Z → A)</option>
          <option value="puntuacion-desc">Calificación (Mayor a menor)</option>
          <option value="puntuacion-asc">Calificación (Menor a mayor)</option>
        </select>
      </section>

      <p class="muted" *ngIf="cargando">Cargando películas vistas...</p>

      <div class="grid-3" *ngIf="!cargando">
        <article class="card" *ngFor="let r of registrosFiltradosYOrdenados">
          <div>
            <div class="card-top">
              <span class="badge-vista">VISTA</span>
              <span class="fav-pill" *ngIf="r.favorito">★ Favorita</span>
            </div>
            <h3>{{ r.tituloPelicula }}</h3>
            <p class="muted">Director: <strong>{{ r.directorPelicula }}</strong></p>
            <p class="muted">Género: {{ r.generoPelicula }}</p>
            <p class="rating">
              Calificación: <strong>{{ r.puntuacion !== null && r.puntuacion !== undefined ? r.puntuacion : 'Sin puntuación' }}</strong>
            </p>
            <p class="resenha" *ngIf="r.resenha">"{{ r.resenha }}"</p>
          </div>

          <div class="card-actions">
            <button type="button" class="btn-secondary" (click)="abrirEdicion(r)">
              Calificar / Reseñar
            </button>
            <button
              type="button"
              class="btn-fav"
              [class.es-favorito]="r.favorito"
              [disabled]="procesandoId === r.id"
              (click)="toggleFavorito(r)"
            >
              {{ r.favorito ? '★ Favorito' : 'Favorito' }}
            </button>
            <button
              type="button"
              class="btn-danger"
              [disabled]="procesandoId === r.id"
              (click)="eliminar(r.id)"
            >
              Quitar
            </button>
          </div>
        </article>

        <p class="muted" *ngIf="registrosFiltradosYOrdenados.length === 0">
          No hay películas vistas que coincidan con los filtros seleccionados.
        </p>
      </div>

      <!-- Ventana compacta de calificación y reseña -->
      <div class="modal-backdrop" *ngIf="editandoRegistro" (click)="cancelarEdicion()">
        <section class="compact-modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Calificar / Reseñar</h2>
            <button type="button" class="btn-close" (click)="cancelarEdicion()">✕</button>
          </div>
          <p class="modal-subtitle">{{ editandoRegistro.tituloPelicula }}</p>

          <div class="compact-fields">
            <label class="compact-field">
              Calificación
              <select [(ngModel)]="editPuntuacion">
                <option [ngValue]="null">Sin puntuación</option>
                <option [ngValue]="1">1</option>
                <option [ngValue]="2">2</option>
                <option [ngValue]="3">3</option>
                <option [ngValue]="4">4</option>
                <option [ngValue]="5">5</option>
              </select>
            </label>

            <label class="compact-field">
              Reseña (máx. 400 caracteres)
              <textarea
                rows="3"
                maxlength="400"
                [(ngModel)]="editResenha"
                placeholder="Escribe tu reseña..."
              ></textarea>
            </label>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-primary" (click)="guardarEdicion()">Guardar</button>
            <button type="button" class="btn-secondary" (click)="cancelarEdicion()">Cancelar</button>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1200px; margin: 0 auto; padding: 1.5rem; color: #f8fafc; font-family: system-ui, sans-serif; }
    .header-row { margin-bottom: 1.25rem; }
    h1 { margin: 0; font-size: 1.6rem; }
    h2 { margin: 0; font-size: 1.15rem; }
    h3 { margin: 0.5rem 0 0.3rem; font-size: 1.1rem; }
    .muted { color: #94a3b8; font-size: 0.88rem; margin: 0.2rem 0; }
    .rating { margin: 0.5rem 0; font-size: 0.92rem; color: #e2e8f0; }
    .resenha { font-size: 0.86rem; color: #cbd5e1; font-style: italic; margin: 0.4rem 0; }
    .panel { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; margin-bottom: 1.25rem; }
    .filters { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
    @media (max-width: 768px) { .filters { grid-template-columns: 1fr; } }
    select, textarea {
      padding: 0.55rem 0.75rem; border-radius: 8px; border: 1px solid #475569;
      background: #0f172a; color: #fff; font-size: 0.9rem; width: 100%; box-sizing: border-box;
    }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    @media (max-width: 960px) { .grid-3 { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .grid-3 { grid-template-columns: 1fr; } }
    .card {
      background: #1e293b; border: 1px solid #334155; border-radius: 10px;
      padding: 1rem; display: flex; flex-direction: column; justify-content: space-between;
    }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; }
    .badge-vista {
      background: rgba(0, 224, 84, 0.16); color: #4df58b; border: 1px solid #00e054;
      padding: 0.15rem 0.55rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600;
    }
    .fav-pill {
      background: rgba(250, 204, 21, 0.2); color: #fde047; border: 1px solid #facc15;
      padding: 0.15rem 0.55rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600;
    }
    .card-actions {
      display: flex;
      gap: 0.45rem;
      margin-top: 0.85rem;
      flex-wrap: wrap;
    }
    button {
      cursor: pointer; border-radius: 7px; border: none;
      padding: 0.48rem 0.65rem; font-size: 0.82rem; font-weight: 600;
    }
    .btn-primary { background: #2563eb; color: #fff; }
    .btn-secondary { background: #334155; color: #f8fafc; }
    .btn-danger { background: #dc2626; color: #fff; }
    .btn-fav {
      background: #334155;
      color: #f8fafc;
      border: 1px solid #475569;
    }
    .btn-fav.es-favorito {
      background: rgba(250, 204, 21, 0.22);
      color: #facc15;
      border: 1px solid #eab308;
    }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(2, 6, 23, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      z-index: 50;
    }
    .compact-modal {
      width: 100%;
      max-width: 420px;
      background: #1e293b;
      border: 1px solid #475569;
      border-radius: 12px;
      padding: 1.15rem;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);
    }
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .modal-subtitle {
      margin: 0.25rem 0 0.9rem;
      color: #94a3b8;
      font-size: 0.9rem;
      font-weight: 600;
    }
    .btn-close {
      background: transparent;
      color: #94a3b8;
      padding: 0.2rem 0.45rem;
      font-size: 1rem;
    }
    .compact-fields {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .compact-field {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      font-size: 0.85rem;
      color: #e2e8f0;
    }
    .form-actions {
      display: flex;
      gap: 0.6rem;
      margin-top: 1rem;
      justify-content: flex-end;
    }
    .mensaje { padding: 0.7rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem; }
    .mensaje.ok { background: rgba(22, 163, 74, 0.18); border: 1px solid #22c55e; color: #bbf7d0; }
    .mensaje.error { background: rgba(239, 68, 68, 0.18); border: 1px solid #ef4444; color: #fecaca; }
  `]
})
export class MisPeliculasComponent implements OnInit {
  private readonly registroService = inject(RegistroService);
  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);

  registros: RegistroPelicula[] = [];
  cargando = false;
  procesandoId: number | null = null;
  filtroGenero = '';
  filtroDirector = '';
  ordenSeleccionado = 'alfabetico-asc';
  mensajeExito = '';
  mensajeError = '';

  editandoRegistro: RegistroPelicula | null = null;
  editPuntuacion: number | null = null;
  editResenha = '';

  ngOnInit(): void {
    this.cargarRegistros();
  }

  get registrosVistos(): RegistroPelicula[] {
    return this.registros.filter((r) => r.estado === 'VISTA');
  }

  get generosDisponibles(): string[] {
    const set = new Set<string>();
    for (const r of this.registrosVistos) {
      if (r.generoPelicula) {
        r.generoPelicula.split(',').forEach((g: string) => {
          const limpio = g.trim();
          if (limpio) set.add(limpio);
        });
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  get directoresDisponibles(): string[] {
    const set = new Set<string>();
    for (const r of this.registrosVistos) {
      if (r.directorPelicula?.trim()) {
        set.add(r.directorPelicula.trim());
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  get registrosFiltradosYOrdenados(): RegistroPelicula[] {
    const lista = this.registrosVistos.filter((r) => {
      const cumpleGenero =
        !this.filtroGenero ||
        (r.generoPelicula || '')
          .split(',')
          .map((g: string) => g.trim().toLowerCase())
          .includes(this.filtroGenero.toLowerCase());
      const cumpleDirector =
        !this.filtroDirector ||
        (r.directorPelicula || '').trim().toLowerCase() === this.filtroDirector.toLowerCase();
      return cumpleGenero && cumpleDirector;
    });

    return [...lista].sort((a, b) => {
      switch (this.ordenSeleccionado) {
        case 'alfabetico-desc':
          return b.tituloPelicula.localeCompare(a.tituloPelicula);
        case 'puntuacion-desc':
          return (b.puntuacion ?? -1) - (a.puntuacion ?? -1);
        case 'puntuacion-asc':
          return (a.puntuacion ?? 999) - (b.puntuacion ?? 999);
        case 'alfabetico-asc':
        default:
          return a.tituloPelicula.localeCompare(b.tituloPelicula);
      }
    });
  }

  cargarRegistros(): void {
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) return;
    this.cargando = true;
    this.registroService.listar(usuarioId).subscribe({
      next: (data) => {
        this.registros = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cargando = false;
        this.mensajeError = err?.error?.message || 'Error al cargar tus películas vistas.';
        this.cdr.detectChanges();
      }
    });
  }

  toggleFavorito(r: RegistroPelicula): void {
    this.mensajeError = '';
    this.mensajeExito = '';
    this.procesandoId = r.id;

    const nuevoFavorito = !r.favorito;
    const payload: RegistroPeliculaRequest = {
      usuarioId: r.usuarioId,
      peliculaId: r.peliculaId,
      estado: 'VISTA',
      puntuacion: r.puntuacion ?? null,
      favorito: nuevoFavorito,
      resenha: r.resenha ?? null
    };

    this.registroService.actualizar(r.id, payload).subscribe({
      next: (actualizado) => {
        this.registros = this.registros.map((item) =>
          item.id === actualizado.id ? actualizado : item
        );
        this.procesandoId = null;
        this.mensajeExito = nuevoFavorito
          ? `"${actualizado.tituloPelicula}" marcada como favorita.`
          : `"${actualizado.tituloPelicula}" quitada de favoritas.`;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.procesandoId = null;
        this.mensajeError = err?.error?.message || 'No se pudo actualizar el favorito.';
        this.cdr.detectChanges();
      }
    });
  }

  abrirEdicion(r: RegistroPelicula): void {
    this.mensajeError = '';
    this.mensajeExito = '';
    this.editandoRegistro = r;
    this.editPuntuacion = r.puntuacion ?? null;
    this.editResenha = r.resenha ?? '';
  }

  cancelarEdicion(): void {
    this.editandoRegistro = null;
  }

  guardarEdicion(): void {
    if (!this.editandoRegistro) return;
    const payload: RegistroPeliculaRequest = {
      usuarioId: this.editandoRegistro.usuarioId,
      peliculaId: this.editandoRegistro.peliculaId,
      estado: 'VISTA',
      puntuacion: this.editPuntuacion,
      favorito: Boolean(this.editandoRegistro.favorito),
      resenha: this.editResenha?.trim() ? this.editResenha.trim() : null
    };

    this.registroService.actualizar(this.editandoRegistro.id, payload).subscribe({
      next: (actualizado) => {
        this.registros = this.registros.map((item) =>
          item.id === actualizado.id ? actualizado : item
        );
        this.mensajeExito = `"${actualizado.tituloPelicula}" actualizada.`;
        this.cancelarEdicion();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo actualizar el registro.';
        this.cdr.detectChanges();
      }
    });
  }

  eliminar(id: number): void {
    this.mensajeError = '';
    this.mensajeExito = '';
    this.procesandoId = id;
    this.registroService.eliminar(id).subscribe({
      next: () => {
        this.registros = this.registros.filter((r) => r.id !== id);
        if (this.editandoRegistro?.id === id) {
          this.cancelarEdicion();
        }
        this.procesandoId = null;
        this.mensajeExito = 'Película eliminada de Mis Películas.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.procesandoId = null;
        this.mensajeError = err?.error?.message || 'No se pudo eliminar el registro.';
        this.cdr.detectChanges();
      }
    });
  }
}