import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistroPelicula } from '../../core/models/pelicula.model';
import { RegistroService } from '../../core/services/registro.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-diario',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>Diario</h1>
      <p class="muted">Cronología de tus películas vistas (sin reseña).</p>

      <p class="muted" *ngIf="cargando">Cargando diario...</p>

      <div class="diario-lista" *ngIf="!cargando">
        <div class="diario-fila" *ngFor="let r of registrosVistosOrdenados">
          <div class="fecha-bloque">
            <span class="mes-anho">{{ formatearMesAnho(r.fechaActualizacion) }}</span>
            <span class="dia">{{ formatearDia(r.fechaActualizacion) }}</span>
          </div>

          <div class="detalle-bloque">
            <div class="titulo-row">
              <strong>{{ r.tituloPelicula }}</strong>
              <span class="fav-oval" *ngIf="r.favorito">★ Favorito</span>
            </div>
            <span class="muted">Fecha: {{ formatearFechaCorta(r.fechaActualizacion) }}</span>
          </div>

          <div class="calificacion-bloque">
            <span>{{ r.puntuacion !== null && r.puntuacion !== undefined ? '★ ' + r.puntuacion + '/5' : 'Sin puntaje' }}</span>
          </div>
        </div>

        <p class="muted" *ngIf="registrosVistosOrdenados.length === 0">
          Todavía no tienes películas vistas en tu diario.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 820px; margin: 0 auto; padding: 1.5rem; color: #f8fafc; font-family: system-ui, sans-serif; }
    h1 { margin: 0 0 0.25rem; font-size: 1.6rem; }
    .muted { color: #94a3b8; font-size: 0.85rem; }
    .diario-lista { display: flex; flex-direction: column; gap: 0.65rem; margin-top: 1.25rem; }
    .diario-fila {
      display: grid; grid-template-columns: 110px 1fr auto; align-items: center; gap: 1rem;
      background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 0.85rem 1rem;
    }
    .fecha-bloque { display: flex; flex-direction: column; align-items: center; border-right: 1px solid #334155; padding-right: 0.75rem; }
    .mes-anho { font-size: 0.75rem; text-transform: uppercase; color: #94a3b8; }
    .dia { font-size: 1.35rem; font-weight: 700; color: #f8fafc; }
    .titulo-row { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
    .fav-oval {
      background: rgba(250, 204, 21, 0.2); color: #facc15; border: 1px solid #eab308;
      padding: 0.1rem 0.6rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600;
    }
    .calificacion-bloque { font-weight: 600; color: #e2e8f0; white-space: nowrap; }
  `]
})
export class DiarioComponent implements OnInit {
  private readonly registroService = inject(RegistroService);
  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);

  registros: RegistroPelicula[] = [];
  cargando = false;

  ngOnInit(): void {
    const usuarioId = this.authService.obtenerUsuarioId();
    if (!usuarioId) return;
    this.cargando = true;
    this.registroService.listar(usuarioId).subscribe({
      next: (data) => {
        this.registros = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  get registrosVistosOrdenados(): RegistroPelicula[] {
    return this.registros
      .filter((r) => r.estado === 'VISTA')
      .sort((a, b) => {
        const fa = a.fechaActualizacion ? new Date(a.fechaActualizacion).getTime() : 0;
        const fb = b.fechaActualizacion ? new Date(b.fechaActualizacion).getTime() : 0;
        return fb - fa;
      });
  }

  private parseFecha(raw?: string | null): Date | null {
    if (!raw) return null;
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }

  formatearMesAnho(raw?: string | null): string {
    const d = this.parseFecha(raw);
    if (!d) return '—';
    return d.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
  }

  formatearDia(raw?: string | null): string {
    const d = this.parseFecha(raw);
    if (!d) return '—';
    return String(d.getDate()).padStart(2, '0');
  }

  formatearFechaCorta(raw?: string | null): string {
    const d = this.parseFecha(raw);
    if (!d) return 'Sin fecha';
    return d.toLocaleDateString('es-ES');
  }
}