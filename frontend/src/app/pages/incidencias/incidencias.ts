import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Api } from '../../services/api';
import { Storage } from '../../services/storage';

@Component({
  selector: 'app-incidencias',
  imports: [],
  templateUrl: './incidencias.html',
  styleUrl: './incidencias.css'
})
export class Incidencias implements OnInit {
  readonly api = inject(Api);
  readonly storage = inject(Storage);

  readonly unidadId = signal<number>(1);
  readonly tipo = signal<'Retraso' | 'Trafico' | 'Desvio' | 'Falla'>('Trafico');
  readonly descripcion = signal<string>('');
  readonly mensajeExito = signal<string | null>(null);

  // Filtro temporal guardado en sessionStorage
  readonly filtroTipo = signal<string>(this.storage.obtenerDeSesion<string>('filtro_incidencia') || 'TODOS');

  readonly incidenciasFiltradas = computed(() => {
    const f = this.filtroTipo();
    if (f === 'TODOS') return this.api.incidencias();
    return this.api.incidencias().filter((i) => i.tipo === f);
  });

  async ngOnInit(): Promise<void> {
    await Promise.all([
      this.api.cargarUnidades(),
      this.api.cargarIncidencias()
    ]);
  }

  cambiarFiltro(valor: string): void {
    this.filtroTipo.set(valor);
    this.storage.guardarEnSesion('filtro_incidencia', valor);
  }

  async enviarReporte(event: Event): Promise<void> {
    event.preventDefault();
    if (!this.descripcion().trim()) return;

    const usuarioId = this.storage.usuarioActual()?.id ?? 4;
    const ok = await this.api.crearIncidencia({
      unidadId: this.unidadId(),
      usuarioId,
      tipo: this.tipo(),
      descripcion: this.descripcion().trim()
    });

    if (ok) {
      this.descripcion.set('');
      this.mensajeExito.set('Incidencia reportada y enviada en tiempo real.');
      setTimeout(() => this.mensajeExito.set(null), 4000);
    }
  }
}