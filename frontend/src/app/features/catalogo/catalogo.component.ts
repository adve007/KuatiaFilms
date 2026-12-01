import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pelicula, PeliculaRequest, EstadoRegistro, RegistroPelicula } from '../../core/models/pelicula.model';
import { PeliculaService } from '../../core/services/pelicula.service';
import { RegistroService } from '../../core/services/registro.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="header-row">
        <div>
          <h1>Catálogo de Películas</h1>
          <p class="muted">Explora el catálogo y agrega películas a tu seguimiento.</p>
        </div>
        <button *ngIf="authService.esAdmin()" type="button" class="btn-primary" (click)="abrirFormularioNueva()">
          {{ mostrarFormNueva ? 'Cerrar formulario' : '+ Nueva película' }}
        </button>
      </div>

      <div class="mensaje ok" *ngIf="mensajeExito">{{ mensajeExito }}</div>
      <div class="mensaje error" *ngIf="mensajeError">{{ mensajeError }}</div>

      <!-- Formulario de alta (solo ADMIN) -->
      <section class="panel" *ngIf="authService.esAdmin() && mostrarFormNueva">
        <h2>Agregar película al catálogo</h2>
        <form class="grid-form" (ngSubmit)="crearPelicula()">
          <label>
            Código externo (opcional)
            <input type="text" name="codigoExterno" [(ngModel)]="formNueva.codigoExterno" placeholder="ej. TMDB-101" />
          </label>
          <label>
            Título *
            <input type="text" name="titulo" [(ngModel)]="formNueva.titulo" required />
          </label>
          <label>
            Director *
            <input type="text" name="director" [(ngModel)]="formNueva.director" required />
          </label>
          <label>
            Género *
            <input type="text" name="genero" [(ngModel)]="formNueva.genero" required />
          </label>
          <label>
            Duración (min) *
            <input type="number" name="duracionMin" [(ngModel)]="formNueva.duracionMin" min="1" required />
          </label>
          <label>
            Año *
            <input type="number" name="anho" [(ngModel)]="formNueva.anho" min="1888" required />
          </label>

          <div class="form-actions full-width">
            <button type="submit" class="btn-primary" [disabled]="guardandoPelicula">
              {{ guardandoPelicula ? 'Guardando...' : 'Crear película' }}
            </button>
            <button type="button" class="btn-secondary" (click)="cancelarNueva()">Cancelar</button>
          </div>
        </form>
      </section>

      <!-- Filtros -->
      <section class="filters panel">
        <input
          type="text"
          [(ngModel)]="filtroTexto"
          placeholder="Buscar por título, director o género..."
        />
        <select [(ngModel)]="filtroGenero">
          <option value="">Todos los géneros</option>
          <option *ngFor="let g of generosDisponibles" [value]="g">{{ g }}</option>
        </select>
      </section>

      <!-- Listado -->
      <p class="muted" *ngIf="cargando">Cargando catálogo...</p>

      <div class="cards-grid" *ngIf="!cargando">
        <article class="card" *ngFor="let p of peliculasFiltradas">
          <div>
            <div class="card-top">
              <div class="tags-row">
                <span class="badge" *ngFor="let gen of separarGeneros(p.genero)">{{ gen }}</span>
              </div>
              <span class="muted">{{ p.anho }} · {{ p.duracionMin }} min</span>
            </div>
            <h3>{{ p.titulo }}</h3>
            <p class="director">Director: <strong>{{ p.director }}</strong></p>
            <p class="codigo muted" *ngIf="p.codigoExterno">Código: {{ p.codigoExterno }}</p>
          </div>

          <div>
            <div class="card-actions">
              <button
                type="button"
                class="btn-estado"
                [class.activo-pendiente]="obtenerEstadoDePelicula(p.id) === 'PENDIENTE'"
                [disabled]="procesandoPeliculaId === p.id"
                (click)="toggleEstado(p, 'PENDIENTE')"
              >
                {{ obtenerEstadoDePelicula(p.id) === 'PENDIENTE' ? '✓ Pendiente' : 'Pendiente' }}
              </button>
              <button
                type="button"
                class="btn-estado"
                [class.activo-vista]="obtenerEstadoDePelicula(p.id) === 'VISTA'"
                [disabled]="procesandoPeliculaId === p.id"
                (click)="toggleEstado(p, 'VISTA')"
              >
                {{ obtenerEstadoDePelicula(p.id) === 'VISTA' ? '✓ Vista' : 'Marcar vista' }}
              </button>
            </div>

            <div class="admin-actions" *ngIf="authService.esAdmin()">
              <button type="button" class="btn-secondary sm" (click)="abrirEdicion(p)">Editar</button>
              <button type="button" class="btn-danger sm" (click)="eliminarPelicula(p.id)">Eliminar</button>
            </div>
          </div>
        </article>

        <p class="muted" *ngIf="peliculasFiltradas.length === 0">
          No hay películas que coincidan con el filtro actual.
        </p>
      </div>

      <!-- Modal compacto de edición (solo ADMIN) -->
      <div class="modal-backdrop" *ngIf="authService.esAdmin() && editandoId !== null" (click)="cerrarEdicion()">
        <section class="compact-modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Editar película #{{ editandoId }}</h2>
            <button type="button" class="btn-close" (click)="cerrarEdicion()">✕</button>
          </div>

          <form class="modal-form" (ngSubmit)="guardarEdicion()">
            <label>
              Código externo (opcional)
              <input type="text" name="editCodigoExterno" [(ngModel)]="formEdicion.codigoExterno" placeholder="ej. TMDB-101" />
            </label>
            <label>
              Título *
              <input type="text" name="editTitulo" [(ngModel)]="formEdicion.titulo" required />
            </label>
            <label>
              Director *
              <input type="text" name="editDirector" [(ngModel)]="formEdicion.director" required />
            </label>
            <label>
              Género *
              <input type="text" name="editGenero" [(ngModel)]="formEdicion.genero" required />
            </label>
            <div class="two-cols">
              <label>
                Duración (min) *
                <input type="number" name="editDuracionMin" [(ngModel)]="formEdicion.duracionMin" min="1" required />
              </label>
              <label>
                Año *
                <input type="number" name="editAnho" [(ngModel)]="formEdicion.anho" min="1888" required />
              </label>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn-primary" [disabled]="guardandoPelicula">
                {{ guardandoPelicula ? 'Guardando...' : 'Guardar cambios' }}
              </button>
              <button type="button" class="btn-secondary" (click)="cerrarEdicion()">Cancelar</button>
            </div>
          </form>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .page {
      max-width: 1100px;
      margin: 0 auto;
      padding: 1.5rem;
      font-family: system-ui, -apple-system, sans-serif;
      color: #f8fafc;
    }
    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.25rem;
    }
    h1 { margin: 0; font-size: 1.6rem; }
    h2 { margin: 0; font-size: 1.15rem; }
    h3 { margin: 0.4rem 0; font-size: 1.15rem; }
    .muted { color: #94a3b8; font-size: 0.9rem; margin: 0.2rem 0; }
    .director { color: #cbd5e1; font-size: 0.92rem; margin: 0.25rem 0 0.8rem; }
    .codigo { font-size: 0.8rem; }
    .panel {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 1.1rem;
      margin-bottom: 1.25rem;
    }
    .filters {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 0.75rem;
    }
    input, select {
      padding: 0.55rem 0.7rem;
      border-radius: 8px;
      border: 1px solid #475569;
      background: #0f172a;
      color: #fff;
      font-size: 0.9rem;
      width: 100%;
      box-sizing: border-box;
    }
    .grid-form {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 0.85rem;
    }
    label { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.85rem; color: #e2e8f0; }
    .full-width { grid-column: 1 / -1; }
    .form-actions { display: flex; gap: 0.6rem; margin-top: 0.5rem; justify-content: flex-end; }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }
    .card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; }
    .badge {
      background: rgba(37, 99, 235, 0.2);
      color: #93c5fd;
      border: 1px solid #3b82f6;
      padding: 0.15rem 0.55rem;
      border-radius: 999px;
      font-size: 0.78rem;
    }
    .card-actions { display: flex; gap: 0.5rem; margin-top: 0.75rem; }
    .admin-actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 0.6rem;
      padding-top: 0.6rem;
      border-top: 1px solid #334155;
    }
    button { cursor: pointer; border-radius: 7px; font-size: 0.85rem; border: none; font-weight: 600; }
    .btn-primary { background: #2563eb; color: #fff; padding: 0.55rem 0.95rem; }
    .btn-secondary { background: #334155; color: #f8fafc; padding: 0.5rem 0.85rem; }
    .btn-danger { background: #dc2626; color: #fff; padding: 0.45rem 0.75rem; }
    .sm { padding: 0.35rem 0.65rem; font-size: 0.8rem; }
    .mensaje {
      padding: 0.75rem 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }
    .btn-estado {
      flex: 1;
      background: #2c3440;
      color: #def;
      border: 1px solid #445566;
      padding: 0.5rem 0.65rem;
      border-radius: 5px;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-estado.activo-pendiente {
      background: rgba(64, 188, 244, 0.18);
      border-color: #40bcf4;
      color: #7cd4fc;
    }
    .btn-estado.activo-vista {
      background: rgba(0, 224, 84, 0.18);
      border-color: #00e054;
      color: #4df58b;
    }
    .tags-row { display: flex; flex-wrap: wrap; gap: 0.3rem; }
    .mensaje.ok { background: rgba(22, 163, 74, 0.18); border: 1px solid #22c55e; color: #bbf7d0; }
    .mensaje.error { background: rgba(239, 68, 68, 0.18); border: 1px solid #ef4444; color: #fecaca; }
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
      max-width: 440px;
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
      margin-bottom: 0.85rem;
    }
    .btn-close {
      background: transparent;
      color: #94a3b8;
      padding: 0.2rem 0.45rem;
      font-size: 1rem;
    }
    .modal-form {
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }
    .two-cols {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.7rem;
    }
  `]
})
export class CatalogoComponent implements OnInit {
  private readonly peliculaService = inject(PeliculaService);
  private readonly registroService = inject(RegistroService);
  readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);

  peliculas: Pelicula[] = [];
  registrosUsuario: RegistroPelicula[] = [];
  procesandoPeliculaId: number | null = null;
  cargando = false;
  guardandoPelicula = false;
  mostrarFormNueva = false;
  editandoId: number | null = null;

  filtroTexto = '';
  filtroGenero = '';
  mensajeExito = '';
  mensajeError = '';

  formNueva: PeliculaRequest = this.crearFormularioVacio();
  formEdicion: PeliculaRequest = this.crearFormularioVacio();

  ngOnInit(): void {
    this.cargarPeliculas();
    this.cargarRegistrosUsuario();
  }

  separarGeneros(generoRaw: string | null | undefined): string[] {
    if (!generoRaw) return [];
    return generoRaw
      .split(',')
      .map((g) => g.trim())
      .filter((g) => g.length > 0);
  }

  get generosDisponibles(): string[] {
    const mapa = new Map<string, string>();
    for (const p of this.peliculas) {
      for (const gen of this.separarGeneros(p.genero)) {
        const clave = gen.toLowerCase();
        if (!mapa.has(clave)) {
          mapa.set(clave, gen);
        }
      }
    }
    return Array.from(mapa.values()).sort((a, b) => a.localeCompare(b));
  }

  get peliculasFiltradas(): Pelicula[] {
    const texto = this.filtroTexto.trim().toLowerCase();
    const generoSel = this.filtroGenero.trim().toLowerCase();

    return this.peliculas.filter((p) => {
      const generosPelicula = this.separarGeneros(p.genero).map((g) => g.toLowerCase());
      const coincideGenero = !generoSel || generosPelicula.includes(generoSel);
      const coincideTexto =
        !texto ||
        p.titulo.toLowerCase().includes(texto) ||
        p.director.toLowerCase().includes(texto) ||
        p.genero.toLowerCase().includes(texto);
      return coincideGenero && coincideTexto;
    });
  }

  cargarPeliculas(): void {
    this.cargando = true;
    this.peliculaService.listar().subscribe({
      next: (data) => {
        this.peliculas = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cargando = false;
        this.mensajeError = err?.error?.message || 'Error al cargar el catálogo';
        this.cdr.detectChanges();
      }
    });
  }

  cargarRegistrosUsuario(): void {
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) return;
    this.registroService.listar(usuarioId).subscribe({
      next: (data) => {
        this.registrosUsuario = data;
        this.cdr.detectChanges();
      },
      error: () => {}
    });
  }

  obtenerRegistroDePelicula(peliculaId: number): RegistroPelicula | undefined {
    return this.registrosUsuario.find((r) => r.peliculaId === peliculaId);
  }

  obtenerEstadoDePelicula(peliculaId: number): EstadoRegistro | null {
    return this.obtenerRegistroDePelicula(peliculaId)?.estado ?? null;
  }

  toggleEstado(pelicula: Pelicula, estadoObjetivo: EstadoRegistro): void {
    this.limpiarMensajes();
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) {
      this.mensajeError = 'No se encontró el usuario activo.';
      this.cdr.detectChanges();
      return;
    }

    this.procesandoPeliculaId = pelicula.id;
    const existente = this.obtenerRegistroDePelicula(pelicula.id);

    if (existente && existente.estado === estadoObjetivo) {
      this.registroService.eliminar(existente.id).subscribe({
        next: () => {
          this.registrosUsuario = this.registrosUsuario.filter((r) => r.id !== existente.id);
          this.procesandoPeliculaId = null;
          this.mensajeExito = `Se quitó "${pelicula.titulo}" de ${estadoObjetivo}.`;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.procesandoPeliculaId = null;
          this.mensajeError = err?.error?.message || 'No se pudo quitar el registro.';
          this.cdr.detectChanges();
        }
      });
      return;
    }

    if (existente) {
      this.registroService.actualizar(existente.id, {
        usuarioId: existente.usuarioId,
        peliculaId: existente.peliculaId,
        estado: estadoObjetivo,
        puntuacion: null,
        favorito: existente.favorito,
        resenha: null
      }).subscribe({
        next: (actualizado) => {
          this.registrosUsuario = this.registrosUsuario.map((r) =>
            r.id === actualizado.id ? actualizado : r
          );
          this.procesandoPeliculaId = null;
          this.mensajeExito = `"${pelicula.titulo}" cambió a ${estadoObjetivo}.`;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.procesandoPeliculaId = null;
          this.mensajeError = err?.error?.message || 'No se pudo cambiar el estado.';
          this.cdr.detectChanges();
        }
      });
      return;
    }

    this.registroService.crear({
      usuarioId,
      peliculaId: pelicula.id,
      estado: estadoObjetivo,
      puntuacion: null,
      favorito: false,
      resenha: null
    }).subscribe({
      next: (creado) => {
        this.registrosUsuario = [...this.registrosUsuario, creado];
        this.procesandoPeliculaId = null;
        this.mensajeExito = `"${pelicula.titulo}" marcada como ${estadoObjetivo}.`;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.procesandoPeliculaId = null;
        this.mensajeError = err?.error?.message || 'No se pudo registrar la película.';
        this.cdr.detectChanges();
      }
    });
  }

  abrirFormularioNueva(): void {
    this.limpiarMensajes();
    this.mostrarFormNueva = !this.mostrarFormNueva;
    if (this.mostrarFormNueva) {
      this.formNueva = this.crearFormularioVacio();
    }
  }

  cancelarNueva(): void {
    this.mostrarFormNueva = false;
    this.formNueva = this.crearFormularioVacio();
  }

  crearPelicula(): void {
    this.limpiarMensajes();
    this.guardandoPelicula = true;

    const payload: PeliculaRequest = {
      ...this.formNueva,
      codigoExterno: this.formNueva.codigoExterno?.trim() ? this.formNueva.codigoExterno.trim() : null
    };

    this.peliculaService.crear(payload).subscribe({
      next: () => {
        this.guardandoPelicula = false;
        this.mensajeExito = 'Película creada en el catálogo.';
        this.cancelarNueva();
        this.cargarPeliculas();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.guardandoPelicula = false;
        this.mensajeError = err?.error?.message || 'No se pudo crear la película (verifica permisos de ADMIN o datos).';
        this.cdr.detectChanges();
      }
    });
  }

  abrirEdicion(p: Pelicula): void {
    this.limpiarMensajes();
    this.editandoId = p.id;
    this.formEdicion = {
      codigoExterno: p.codigoExterno,
      titulo: p.titulo,
      director: p.director,
      genero: p.genero,
      duracionMin: p.duracionMin,
      anho: p.anho
    };
  }

  cerrarEdicion(): void {
    this.editandoId = null;
    this.formEdicion = this.crearFormularioVacio();
  }

  guardarEdicion(): void {
    if (this.editandoId === null) return;
    this.limpiarMensajes();
    this.guardandoPelicula = true;

    const payload: PeliculaRequest = {
      ...this.formEdicion,
      codigoExterno: this.formEdicion.codigoExterno?.trim() ? this.formEdicion.codigoExterno.trim() : null
    };

    this.peliculaService.actualizar(this.editandoId, payload).subscribe({
      next: () => {
        this.guardandoPelicula = false;
        this.mensajeExito = 'Película actualizada.';
        this.cerrarEdicion();
        this.cargarPeliculas();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.guardandoPelicula = false;
        this.mensajeError = err?.error?.message || 'No se pudo actualizar la película.';
        this.cdr.detectChanges();
      }
    });
  }

  eliminarPelicula(id: number): void {
    this.limpiarMensajes();
    this.peliculaService.eliminar(id).subscribe({
      next: () => {
        this.mensajeExito = 'Película eliminada.';
        this.cargarPeliculas();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo eliminar la película.';
      }
    });
  }

  private crearFormularioVacio(): PeliculaRequest {
    return {
      codigoExterno: null,
      titulo: '',
      director: '',
      genero: '',
      duracionMin: 120,
      anho: 2024
    };
  }

  private limpiarMensajes(): void {
    this.mensajeExito = '';
    this.mensajeError = '';
  }
}