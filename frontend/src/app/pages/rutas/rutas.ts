import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../../services/api';
import { Storage } from '../../services/storage';

@Component({
  selector: 'app-rutas',
  imports: [RouterLink],
  templateUrl: './rutas.html',
  styleUrl: './rutas.css'
})
export class Rutas implements OnInit {
  readonly api = inject(Api);
  readonly storage = inject(Storage);

  readonly busqueda = signal<string>('');

  readonly rutasFiltradas = computed(() => {
    const q = this.busqueda().toLowerCase().trim();
    if (!q) return this.api.rutas();
    return this.api.rutas().filter(
      (r) =>
        r.nombre.toLowerCase().includes(q) ||
        r.origen.toLowerCase().includes(q) ||
        r.destino.toLowerCase().includes(q)
    );
  });

  async ngOnInit(): Promise<void> {
    await this.api.cargarRutas();
  }

  esFavorita(id: number): boolean {
    return this.storage.rutasFavoritas().includes(id);
  }
}