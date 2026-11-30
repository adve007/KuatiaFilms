import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegistroPelicula } from '../../core/models/pelicula.model';
import { RegistroService } from '../../core/services/registro.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-pendientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="header-row">
        <h1>Pendientes ({{ registrosPendientes.length }})</h1>
        <p class="muted">Películas que aún tienes pendientes por ver.</p>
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

        <select [(ngModel)]="ordenAlfabetico">
          <option value="asc">Alfabético (A → Z)</option>
          <option value="desc">Alfabético (Z → A)</option>
        </select>
      </section>

      <p class="muted" *ngIf="cargando">Cargando pendientes...</p>

      <div class="grid-3" *ngIf="!cargando">
        <article class="card" *ngFor="let r of registrosFiltradosYOrdenados">
          <div>
            <span class="badge-pendiente">PENDIENTE</span>
            <h3>{{ r.tituloPelicula }}</h3>
            <p class="muted">Director: <strong>{{ r.directorPelicula }}</strong></p>
            <p class="muted">Género: {{ r.generoPelicula }}</p>
          </div>

          <div class="card-actions">
            <button type="button" class="btn-primary" (click)="marcarComoVista(r)">Marcar vista</button>
            <button type="button" class="btn-danger" (click)="eliminar(r.id)">Quitar</button>
          </div>
        </article>

        <p class="muted" *ngIf="registrosFiltradosYOrdenados.length === 0">
          No hay películas pendientes con los filtros actuales.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1200px; margin: 0 auto; padding: 1.5rem; color: #f8fafc; font-family: system-ui, sans-serif; }
    .header-row { margin-bottom: 1.25rem; }
    h1 { margin: 0; font-size: 1.6rem; }
    h3 { margin: 0.5rem 0 0.3rem; font-size: 1.1rem; }
    .muted { color: #94a3b8; font-size: 0.88rem; margin: 0.2rem 0; }
    .panel { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; margin-bottom: 1.25rem; }
    .filters { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
    @media (max-width: 768px) { .filters { grid-template-columns: 1fr; } }
    select { padding: 0.55rem 0.75rem; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #fff; font-size: 0.9rem; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    @media (max-width: 960px) { .grid-3 { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .grid-3 { grid-template-columns: 1fr; } }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; display: flex; flex-direction: column; justify-content: space-between; }
    .badge-pendiente {
      display: inline-block; background: rgba(64, 188, 244, 0.16); color: #7cd4fc;
      border: 1px solid #40bcf4; padding: 0.15rem 0.55rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600;
    }
    .card-actions { display: flex; gap: 0.5rem; margin-top: 0.85rem; }
    button { cursor: pointer; border-radius: 7px; border: none; padding: 0.45rem 0.75rem; font-size: 0.85rem; }
    .btn-primary { background: #2563eb; color: #fff; font-weight: 600; }
    .btn-danger { background: #dc2626; color: #fff; }
    .mensaje { padding: 0.7rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem; }
    .mensaje.ok { background: rgba(22, 163, 74, 0.18); border: 1px solid #22c55e; color: #bbf7d0; }
    .mensaje.error { background: rgba(239, 68, 68, 0.18); border: 1px solid #ef4444; color: #fecaca; }
  `]
})
export class PendientesComponent implements OnInit {
  private readonly registroService = inject(RegistroService);
  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);

  registros: RegistroPelicula[] = [];
  cargando = false;
  filtroGenero = '';
  filtroDirector = '';
  ordenAlfabetico: 'asc' | 'desc' = 'asc';
  mensajeExito = '';
  mensajeError = '';

  ngOnInit(): void {
    this.cargarRegistros();
  }

  get registrosPendientes(): RegistroPelicula[] {
    return this.registros.filter((r) => r.estado === 'PENDIENTE');
  }

  get generosDisponibles(): string[] {
    const set = new Set<string>();
    for (const r of this.registrosPendientes) {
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
    for (const r of this.registrosPendientes) {
      if (r.directorPelicula?.trim()) {
        set.add(r.directorPelicula.trim());
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  get registrosFiltradosYOrdenados(): RegistroPelicula[] {
    const lista = this.registrosPendientes.filter((r) => {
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

    return [...lista].sort((a, b) =>
      this.ordenAlfabetico === 'asc'
        ? a.tituloPelicula.localeCompare(b.tituloPelicula)
        : b.tituloPelicula.localeCompare(a.tituloPelicula)
    );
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
        this.mensajeError = err?.error?.message || 'Error al cargar pendientes.';
        this.cdr.detectChanges();
      }
    });
  }

  marcarComoVista(r: RegistroPelicula): void {
    this.registroService.actualizar(r.id, {
      usuarioId: r.usuarioId,
      peliculaId: r.peliculaId,
      estado: 'VISTA',
      puntuacion: null,
      favorito: false,
      resenha: null
    }).subscribe({
      next: (actualizado) => {
        this.registros = this.registros.map((item) =>
          item.id === actualizado.id ? actualizado : item
        );
        this.mensajeExito = `"${actualizado.tituloPelicula}" marcada como VISTA.`;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo actualizar a VISTA.';
        this.cdr.detectChanges();
      }
    });
  }

  eliminar(id: number): void {
    this.registroService.eliminar(id).subscribe({
      next: () => {
        this.registros = this.registros.filter((r) => r.id !== id);
        this.mensajeExito = 'Película eliminada de Pendientes.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.mensajeError = err?.error?.message || 'No se pudo eliminar.';
        this.cdr.detectChanges();
      }
    });
  }
}