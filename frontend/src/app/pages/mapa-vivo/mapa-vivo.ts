import { AfterViewInit, Component, effect, inject, OnDestroy, signal } from '@angular/core';
import * as L from 'leaflet';
import { Api } from '../../services/api';
import { Geo } from '../../services/geo';
import { Socket } from '../../services/socket';
import { Storage } from '../../services/storage';

@Component({
  selector: 'app-mapa-vivo',
  imports: [],
  templateUrl: './mapa-vivo.html',
  styleUrl: './mapa-vivo.css'
})
export class MapaVivo implements AfterViewInit, OnDestroy {
  readonly api = inject(Api);
  readonly geo = inject(Geo);
  readonly socket = inject(Socket);
  readonly storage = inject(Storage);

  readonly rutaFiltro = signal<string>(this.storage.obtenerDeSesion<string>('filtro_ruta') || 'TODAS');

  private map!: L.Map;
  private marcadorUsuario?: L.Marker;
  private marcadoresCombis: Record<number, L.Marker> = {};

  constructor() {
    // Actualiza marcadores automáticamente cuando llegan coordenadas por SignalR o cambia el filtro
    effect(() => {
      const ubicaciones = Object.values(this.socket.ubicacionesEnVivo());
      const filtro = this.rutaFiltro();
      if (!this.map) return;

      const visibles = new Set<number>();

      for (const c of ubicaciones) {
        if (filtro !== 'TODAS' && c.ruta !== filtro) continue;
        visibles.add(c.unidadId);

        const htmlPopup = `<b>${c.numeroEconomico}</b><br>${c.ruta}<br><small>Actualizado: ${c.hora}</small>`;

        if (this.marcadoresCombis[c.unidadId]) {
          this.marcadoresCombis[c.unidadId].setLatLng([c.lat, c.lng]).setPopupContent(htmlPopup);
        } else {
          const iconoCombi = L.divIcon({
            className: 'pin-combi',
            html: `<span>🚐 ${c.numeroEconomico}</span>`,
            iconSize: [95, 28],
            iconAnchor: [47, 14]
          });
          this.marcadoresCombis[c.unidadId] = L.marker([c.lat, c.lng], { icon: iconoCombi })
            .addTo(this.map)
            .bindPopup(htmlPopup);
        }
      }

      // Elimina marcadores filtrados
      for (const idStr of Object.keys(this.marcadoresCombis)) {
        const id = Number(idStr);
        if (!visibles.has(id)) {
          this.marcadoresCombis[id].remove();
          delete this.marcadoresCombis[id];
        }
      }
    });
  }

  async ngAfterViewInit(): Promise<void> {
    await this.api.cargarRutas();
    this.socket.iniciar();

    const pos = await this.geo.obtenerUbicacionActual();

    this.map = L.map('mapa-teziutlan').setView([pos.lat, pos.lng], 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);

    const iconoUsuario = L.divIcon({
      className: 'pin-usuario',
      html: '<span>📍 Tú</span>',
      iconSize: [60, 26],
      iconAnchor: [30, 13]
    });

    this.marcadorUsuario = L.marker([pos.lat, pos.lng], { icon: iconoUsuario })
      .addTo(this.map)
      .bindPopup('Tu ubicación actual');
  }

  cambiarFiltro(valor: string): void {
    this.rutaFiltro.set(valor);
    this.storage.guardarEnSesion('filtro_ruta', valor);
  }

  async centrarEnMi(): Promise<void> {
    const pos = await this.geo.obtenerUbicacionActual();
    this.map?.setView([pos.lat, pos.lng], 16);
    this.marcadorUsuario?.setLatLng([pos.lat, pos.lng]);
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}