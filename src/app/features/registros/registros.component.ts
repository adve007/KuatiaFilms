import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstadoRegistro, Pelicula, RegistroPelicula } from '../../core/models/pelicula.model';
import { RegistroService } from '../../core/services/registro.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-registros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <h1>Mis Películas y Recomendaciones</h1>
      <p class="muted">Gestiona películas pendientes o vistas, califica de 1 a 5, escribe reseñas y revisa sugerencias.</p>

      <div class="mensaje ok" *ngIf="mensajeExito">{{ mensajeExito }}</div>
      <div class="mensaje error" *ngIf="mensajeError">{{ mensajeError }}</div>

      <section class="panel">
        <h2>Mi seguimiento</h2>
        <p class="muted" *ngIf="cargandoRegistros">Cargando tus registros...</p>

        <div class="registros-lista" *ngIf="!cargandoRegistros">
          <div class="registro-card" *ngFor="let r of registros">
            <div class="registro-main">
              <div>
                <span class="estado-badge" [class.vista]="r.estado === 'VISTA'">{{ r.estado }}</span>
                <span class="fav-badge" *ngIf="r.favorito">★ Favorita</span>
                <h3>{{ r.tituloPelicula }}</h3>
                <p class="muted">{{ r.generoPelicula }} · Dir. {{ r.directorPelicula }}</p>

                <p class="puntuacion-resumen" *ngIf="r.estado === 'VISTA'">
                  {{ r.puntuacion != null ? 'Puntuación: ' + r.puntuacion + '/5' : 'Sin puntuación' }}
                </p>

                <p class="resenha" *ngIf="r.resenha">“{{ r.resenha }}”</p>
              </div>
            </div>

            <div class="acciones-rapidas">
              <button
                *ngIf="r.estado === 'PENDIENTE'"
                type="button"
                class="btn-primary sm"
                (click)="marcarVista(r)"
              >
                Marcar VISTA
              </button>

              <button
                *ngIf="r.estado === 'VISTA'"
                type="button"
                class="btn-secondary sm"
                (click)="alternarFavorito(r)"
              >
                {{ r.favorito ? 'Quitar fav' : 'Favorito' }}
              </button>

              <button
                *ngIf="r.estado === 'VISTA'"
                type="button"
                class="btn-secondary sm"
                (click)="seleccionarParaCalificar(r)"
              >
                Calificar / Reseña
              </button>

              <button
                type="button"
                class="btn-danger sm"
                (click)="eliminarRegistro(r.id)"
              >
                Eliminar
              </button>
            </div>

            <!-- Editor inline para puntuar y reseñar si está VISTA -->
            <div class="editor-box" *ngIf="editandoRegistroId === r.id">
              <div class="editor-grid">
                <label>
                  Puntuación (opcional, 1 a 5)
                  <select [(ngModel)]="editPuntuacion">
                    <option [ngValue]="null">Sin puntuación</option>
                    <option [ngValue]="1">1</option>
                    <option [ngValue]="2">2</option>
                    <option [ngValue]="3">3</option>
                    <option [ngValue]="4">4</option>
                    <option [ngValue]="5">5</option>
                  </select>
                </label>
                <label class="grow">
                  Reseña (máx. 400 caracteres)
                  <textarea
                    rows="2"
                    maxlength="400"
                    [(ngModel)]="editResenha"
                    placeholder="Escribe tu opinión (opcional)..."
                  ></textarea>
                </label>
              </div>
              <div class="editor-btns">
                <button type="button" class="btn-primary sm" (click)="guardarCalificacion(r)">Guardar</button>
                <button type="button" class="btn-secondary sm" (click)="editandoRegistroId = null">Cancelar</button>
              </div>
            </div>
          </div>

          <p class="muted" *ngIf="registros.length === 0">
            Aún no tienes películas registradas. Ve al Catálogo para agregar alguna.
          </p>
        </div>
      </section>

      <section class="panel">
        <div class="rec-header">
          <div>
            <h2>Recomendaciones para ti</h2>
            <p class="muted">Basadas en tus películas vistas, favoritas o mejor puntuadas.</p>
          </div>
        </div>

        <p class="muted" *ngIf="cargandoRecomendaciones">Calculando recomendaciones...</p>

        <div class="rec-grid" *ngIf="!cargandoRecomendaciones">
          <div class="rec-card" *ngFor="let p of recomendaciones">
            <span class="badge">{{ p.genero }}</span>
            <h3>{{ p.titulo }}</h3>
            <p class="muted">{{ p.director }} · {{ p.anho }} · {{ p.duracionMin }} min</p>

            <div class="rec-actions">
              <button
                type="button"
                class="btn-secondary sm"
                (click)="registrarRecomendacion(p, 'PENDIENTE')"
              >
                + Pendiente
              </button>
              <button
                type="button"
                class="btn-primary sm"
                (click)="registrarRecomendacion(p, 'VISTA')"
              >
                ✓ Vista
              </button>
            </div>
          </div>

          <p class="muted" *ngIf="recomendaciones.length === 0">
            No hay nuevas recomendaciones por mostrar en este momento.
          </p>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .page {
      max-width: 1000px;
      margin: 0 auto;
      padding: 1.5rem;
      font-family: system-ui, -apple-system, sans-serif;
      color: #f8fafc;
    }
    h1 { margin: 0; font-size: 1.6rem; }
    h2 { margin: 0 0 0.3rem; font-size: 1.2rem; }
    h3 { margin: 0.35rem 0; font-size: 1.1rem; }
    .muted { color: #94a3b8; font-size: 0.9rem; margin: 0.2rem 0; }
    .small { font-size: 0.82rem; }
    .panel {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 1.15rem;
      margin-top: 1.25rem;
    }
    .registros-lista { display: flex; flex-direction: column; gap: 0.85rem; margin-top: 0.8rem; }
    .registro-card {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 9px;
      padding: 0.95rem;
    }
    .registro-main {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 0.8rem;
    }
    .estado-badge {
      font-size: 0.75rem;
      padding: 0.15rem 0.5rem;
      border-radius: 999px;
      background: #334155;
      color: #e2e8f0;
      margin-right: 0.4rem;
    }
    .estado-badge.vista { background: rgba(34, 197, 94, 0.2); color: #86efac; border: 1px solid #22c55e; }
    .fav-badge {
      font-size: 0.75rem;
      padding: 0.15rem 0.5rem;
      border-radius: 999px;
      background: rgba(234, 179, 8, 0.18);
      color: #fde047;
      border: 1px solid #eab308;
    }
    .resenha { color: #e2e8f0; font-style: italic; margin: 0.4rem 0; font-size: 0.9rem; }
    .acciones-rapidas { display: flex; gap: 0.45rem; flex-wrap: wrap; }
    .editor-box {
      margin-top: 0.85rem;
      padding-top: 0.85rem;
      border-top: 1px solid #1e293b;
    }
    .editor-grid { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .editor-grid .grow { flex: 1; min-width: 240px; }
    label { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.85rem; color: #e2e8f0; }
    select, textarea {
      padding: 0.5rem 0.65rem;
      border-radius: 7px;
      border: 1px solid #475569;
      background: #1e293b;
      color: #fff;
      font-family: inherit;
    }
    .editor-btns { display: flex; gap: 0.5rem; margin-top: 0.6rem; }
    .rec-header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
    .rec-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 0.85rem;
      margin-top: 0.85rem;
    }
    .rec-card {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 9px;
      padding: 0.85rem;
    }
    .badge {
      background: rgba(37, 99, 235, 0.2);
      color: #93c5fd;
      border: 1px solid #3b82f6;
      padding: 0.12rem 0.5rem;
      border-radius: 999px;
      font-size: 0.75rem;
    }
    button { cursor: pointer; border-radius: 7px; border: none; }
    .btn-primary { background: #2563eb; color: #fff; font-weight: 600; }
    .btn-secondary { background: #334155; color: #f8fafc; }
    .btn-outline { background: transparent; color: #e2e8f0; border: 1px solid #475569; }
    .btn-danger { background: #dc2626; color: #fff; }
    .sm { padding: 0.4rem 0.7rem; font-size: 0.82rem; }
    .mensaje {
      padding: 0.75rem 1rem;
      border-radius: 8px;
      margin-top: 1rem;
      font-size: 0.9rem;
    }
    .mensaje.ok { background: rgba(22, 163, 74, 0.18); border: 1px solid #22c55e; color: #bbf7d0; }
    .mensaje.error { background: rgba(239, 68, 68, 0.18); border: 1px solid #ef4444; color: #fecaca; }

    .rec-actions {
      display: flex;
      gap: 8px;
      margin-top: 10px;
    }

    .rec-actions button {
      flex: 1;
      padding: 5px 8px;
      font-size: 12px;
    }
    .puntuacion-resumen {
      margin: 6px 0 4px;
      font-size: 0.9rem;
      color: var(--text-secondary);
    }

  `]
})
export class RegistrosComponent implements OnInit {
  private readonly registroService = inject(RegistroService);
  private readonly authService = inject(AuthService);

  private readonly cdr = inject(ChangeDetectorRef);

  registros: RegistroPelicula[] = [];
  recomendaciones: Pelicula[] = [];
  cargandoRegistros = false;
  cargandoRecomendaciones = false;

  editandoRegistroId: number | null = null;
  editPuntuacion: number | null = null;
  editResenha = '';

  mensajeExito = '';
  mensajeError = '';

  ngOnInit(): void {
    this.cargarTodo();
  }

  cargarTodo(): void {
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) {
      this.mensajeError = 'No hay usuario autenticado.';
      return;
    }
    this.cargarRegistros(usuarioId);
    this.cargarRecomendaciones(usuarioId);
  }

  cargarRegistros(usuarioId?: number): void {
    const id = usuarioId ?? this.authService.obtenerUsuarioId();
    if (!id) return;

    this.cargandoRegistros = true;
    this.registroService.listar(id).subscribe({
      next: (data) => {
        this.registros = data;
        this.cargandoRegistros = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cargandoRegistros = false;
        this.mensajeError = err?.error?.message || 'Error al cargar tus películas.';
        this.cdr.detectChanges();
      }
    });
  }

  cargarRecomendaciones(usuarioId?: number): void {
    const id = usuarioId ?? this.authService.obtenerUsuarioId();
    if (!id) return;

    this.cargandoRecomendaciones = true;
    this.registroService.obtenerRecomendaciones(id).subscribe({
      next: (data) => {
        this.recomendaciones = data;
        this.cargandoRecomendaciones = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cargandoRecomendaciones = false;
        this.mensajeError = err?.error?.message || 'Error al cargar recomendaciones.';
        this.cdr.detectChanges();
      }
    });
  }

  marcarVista(r: RegistroPelicula): void {
    this.limpiarMensajes();
    const estado: EstadoRegistro = 'VISTA';
    this.registroService.actualizar(r.id, {
      usuarioId: r.usuarioId,
      peliculaId: r.peliculaId,
      estado,
      puntuacion: r.puntuacion ?? null,
      favorito: r.favorito,
      resenha: r.resenha
    }).subscribe({
      next: () => {
        this.mensajeExito = `"${r.tituloPelicula}" marcada como VISTA.`;
        this.cargarTodo();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo actualizar el estado.';
        this.cdr.detectChanges();
      }
    });
  }

  alternarFavorito(r: RegistroPelicula): void {
    this.limpiarMensajes();
    this.registroService.actualizar(r.id, {
      usuarioId: r.usuarioId,
      peliculaId: r.peliculaId,
      estado: r.estado,
      puntuacion: r.puntuacion,
      favorito: !r.favorito,
      resenha: r.resenha
    }).subscribe({
      next: () => {
        this.mensajeExito = !r.favorito
          ? `"${r.tituloPelicula}" marcada como favorita.`
          : `"${r.tituloPelicula}" quitada de favoritas.`;
        this.cargarTodo();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo actualizar favorito.';
        this.cdr.detectChanges();
      }
    });
  }

  seleccionarParaCalificar(r: RegistroPelicula): void {
    this.limpiarMensajes();
    if (r.estado !== 'VISTA') {
      this.mensajeError = 'Primero debes marcar la película como VISTA para calificarla o reseñarla.';
      this.cdr.detectChanges();
      return;
    }
    this.editandoRegistroId = r.id;
    this.editPuntuacion = r.puntuacion;
    this.editResenha = r.resenha ?? '';
  }

  guardarCalificacion(r: RegistroPelicula): void {
    this.limpiarMensajes();
    const resenhaLimpia = this.editResenha.trim() ? this.editResenha.trim() : null;
    this.registroService.actualizar(r.id, {
      usuarioId: r.usuarioId,
      peliculaId: r.peliculaId,
      estado: r.estado,
      puntuacion: this.editPuntuacion,
      favorito: r.favorito,
      resenha: resenhaLimpia
    }).subscribe({
      next: () => {
        this.mensajeExito = `Calificación y reseña guardadas para "${r.tituloPelicula}".`;
        this.editandoRegistroId = null;
        this.cargarTodo();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo guardar la calificación.';
        this.cdr.detectChanges();
      }
    });
  }

  eliminarRegistro(id: number): void {
    this.limpiarMensajes();
    this.registroService.eliminar(id).subscribe({
      next: () => {
        this.mensajeExito = 'Registro eliminado.';
        this.cargarTodo();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo eliminar el registro.';
        this.cdr.detectChanges();
      }
    });
  }

  registrarRecomendacion(pelicula: Pelicula, estado: EstadoRegistro): void {
    this.limpiarMensajes();
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) {
      this.mensajeError = 'No hay usuario autenticado.';
      this.cdr.detectChanges();
      return;
    }

    this.registroService.crear({
      usuarioId,
      peliculaId: pelicula.id,
      estado,
      puntuacion: null,
      favorito: false,
      resenha: null
    }).subscribe({
      next: () => {
        this.mensajeExito = estado === 'VISTA'
          ? `"${pelicula.titulo}" marcada como VISTA.`
          : `"${pelicula.titulo}" agregada a PENDIENTE.`;
        this.cargarTodo();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo registrar la película.';
        this.cdr.detectChanges();
      }
    });
  }

  private limpiarMensajes(): void {
    this.mensajeExito = '';
    this.mensajeError = '';
  }
}