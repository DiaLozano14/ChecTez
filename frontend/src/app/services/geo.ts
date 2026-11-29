import { Service, signal } from '@angular/core';

@Service()
export class Geo {
  // Centro de Teziutlán por defecto si aún no se concede permiso GPS
  readonly coordsUsuario = signal<{ lat: number; lng: number }>({ lat: 19.8173, lng: -97.3595 });
  readonly permisoConcedido = signal<boolean>(false);
  readonly errorGps = signal<string | null>(null);
  private watchId: number | null = null;

  obtenerUbicacionActual(): Promise<{ lat: number; lng: number }> {
    return new Promise((resolve) => {
      if (!('geolocation' in navigator)) {
        this.errorGps.set('El navegador no soporta geolocalización');
        resolve(this.coordsUsuario());
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const punto = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          this.coordsUsuario.set(punto);
          this.permisoConcedido.set(true);
          this.errorGps.set(null);
          resolve(punto);
        },
        (err) => {
          this.errorGps.set(err.message);
          resolve(this.coordsUsuario());
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });
  }

  iniciarRastreo(alActualizar: (lat: number, lng: number) => void): void {
    if (!('geolocation' in navigator) || this.watchId !== null) return;

    this.watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const punto = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        this.coordsUsuario.set(punto);
        this.permisoConcedido.set(true);
        alActualizar(punto.lat, punto.lng);
      },
      (err) => this.errorGps.set(err.message),
      { enableHighAccuracy: true }
    );
  }

  detenerRastreo(): void {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }
}