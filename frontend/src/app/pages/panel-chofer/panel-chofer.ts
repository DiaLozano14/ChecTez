import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Api } from '../../services/api';
import { Geo } from '../../services/geo';
import { Socket } from '../../services/socket';

@Component({
  selector: 'app-panel-chofer',
  imports: [],
  templateUrl: './panel-chofer.html',
  styleUrl: './panel-chofer.css'
})
export class PanelChofer implements OnInit, OnDestroy {
  readonly api = inject(Api);
  readonly geo = inject(Geo);
  readonly socket = inject(Socket);

  readonly unidadSeleccionadaId = signal<number>(1);
  readonly transmitiendoGps = signal<boolean>(false);
  readonly simulando = signal<boolean>(false);
  readonly ultimoEnvio = signal<string>('Sin envíos aún');

  private timerSimulacion: any = null;
  private paso = 0;

  // Puntos reales entre Centro de Teziutlán y el Tecnológico (ITST)
  private readonly recorridoTeziutlan = [
    { lat: 19.8173, lng: -97.3595 },
    { lat: 19.8195, lng: -97.3582 },
    { lat: 19.8221, lng: -97.3568 },
    { lat: 19.8254, lng: -97.3551 },
    { lat: 19.8289, lng: -97.3534 },
    { lat: 19.8325, lng: -97.3519 }
  ];

  async ngOnInit(): Promise<void> {
    await this.api.cargarUnidades();
    this.socket.iniciar();
  }

  private async emitirPunto(lat: number, lng: number): Promise<void> {
    const unidad = this.api.unidades().find((u) => u.id === this.unidadSeleccionadaId());
    if (!unidad) return;

    const hora = new Date().toLocaleTimeString();
    await this.socket.enviarUbicacion({
      unidadId: unidad.id,
      numeroEconomico: unidad.numeroEconomico,
      ruta: unidad.nombreRuta || 'Ruta 1 - Tecnologico',
      lat,
      lng,
      hora
    });

    this.ultimoEnvio.set(`${unidad.numeroEconomico} -> (${lat.toFixed(4)}, ${lng.toFixed(4)}) a las ${hora}`);
  }

  iniciarGpsReal(): void {
    this.detenerTodo();
    this.transmitiendoGps.set(true);
    this.geo.iniciarRastreo((lat, lng) => {
      this.emitirPunto(lat, lng);
    });
  }

  iniciarSimulacion(): void {
    this.detenerTodo();
    this.simulando.set(true);

    this.timerSimulacion = setInterval(() => {
      const punto = this.recorridoTeziutlan[this.paso % this.recorridoTeziutlan.length];
      this.emitirPunto(punto.lat, punto.lng);
      this.paso++;
    }, 2000);
  }

  detenerTodo(): void {
    this.geo.detenerRastreo();
    this.transmitiendoGps.set(false);
    if (this.timerSimulacion) {
      clearInterval(this.timerSimulacion);
      this.timerSimulacion = null;
    }
    this.simulando.set(false);
  }

  ngOnDestroy(): void {
    this.detenerTodo();
  }
}