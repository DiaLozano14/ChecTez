import { Service, signal } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { CoordenadaCombi, Incidencia } from '../models/checktez';

@Service()
export class Socket {
  private readonly hubUrl = 'http://localhost:5063/combisHub';
  private conexion: signalR.HubConnection | null = null;

  readonly estado = signal<'desconectado' | 'conectando' | 'conectado' | 'reconectando' | 'error'>('desconectado');
  readonly ultimoError = signal<string | null>(null);
  readonly ubicacionesEnVivo = signal<Record<number, CoordenadaCombi>>({});
  readonly alertaEnVivo = signal<Incidencia | null>(null);

  iniciar(): void {
    if (this.conexion && this.conexion.state !== signalR.HubConnectionState.Disconnected) {
      return;
    }

    this.estado.set('conectando');
    this.conexion = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl)
      .withAutomaticReconnect([0, 2000, 5000, 10000])
      .build();

    this.conexion.on('RecibirCoords', (coord: CoordenadaCombi) => {
      this.ubicacionesEnVivo.update((mapa) => ({
        ...mapa,
        [coord.unidadId]: coord
      }));
    });

    this.conexion.on('NuevaIncidencia', (incidencia: Incidencia) => {
      this.alertaEnVivo.set(incidencia);
    });

    this.conexion.onreconnecting((err) => {
      this.estado.set('reconectando');
      if (err) this.ultimoError.set(err.message);
    });

    this.conexion.onreconnected(() => {
      this.estado.set('conectado');
      this.ultimoError.set(null);
    });

    this.conexion.onclose((err) => {
      if (err) {
        this.estado.set('error');
        this.ultimoError.set(err.message);
      } else {
        this.estado.set('desconectado');
      }
    });

    this.conexion
      .start()
      .then(() => {
        this.estado.set('conectado');
        this.ultimoError.set(null);
      })
      .catch((err) => {
        this.estado.set('error');
        this.ultimoError.set(String(err));
      });
  }

  async enviarUbicacion(coord: CoordenadaCombi): Promise<void> {
    if (this.conexion?.state === signalR.HubConnectionState.Connected) {
      await this.conexion.invoke('EnviarCoordenadas', coord);
    }
  }

  detener(): void {
    this.conexion?.stop();
    this.estado.set('desconectado');
  }
}