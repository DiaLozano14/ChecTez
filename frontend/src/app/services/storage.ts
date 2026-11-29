import { Service, signal } from '@angular/core';
import { Usuario } from '../models/checktez';

@Service()
export class Storage {
  readonly usuarioActual = signal<Usuario | null>(this.leerUsuarioCookie());
  readonly rutasFavoritas = signal<number[]>(this.leerFavoritasLocal());

  // COOKIES: sesión del usuario
  guardarSesionCookie(usuario: Usuario, token: string, dias = 1): void {
    const expira = new Date(Date.now() + dias * 86400000).toUTCString();
    document.cookie = `ct_token=${encodeURIComponent(token)}; expires=${expira}; path=/; SameSite=Lax`;
    document.cookie = `ct_user=${encodeURIComponent(JSON.stringify(usuario))}; expires=${expira}; path=/; SameSite=Lax`;
    this.usuarioActual.set(usuario);
  }

  obtenerTokenCookie(): string | null {
    const match = document.cookie.match(/(?:^|;\s*)ct_token=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : null;
  }

  cerrarSesionCookie(): void {
    document.cookie = 'ct_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'ct_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    this.usuarioActual.set(null);
  }

  private leerUsuarioCookie(): Usuario | null {
    const match = document.cookie.match(/(?:^|;\s*)ct_user=([^;]*)/);
    if (!match) return null;
    try {
      return JSON.parse(decodeURIComponent(match[1]));
    } catch {
      return null;
    }
  }

  // LOCALSTORAGE: rutas favoritas
  toggleFavorita(rutaId: number): void {
    this.rutasFavoritas.update((lista) => {
      const nueva = lista.includes(rutaId)
        ? lista.filter((id) => id !== rutaId)
        : [...lista, rutaId];
      localStorage.setItem('ct_favoritas', JSON.stringify(nueva));
      return nueva;
    });
  }

  private leerFavoritasLocal(): number[] {
    try {
      return JSON.parse(localStorage.getItem('ct_favoritas') || '[]');
    } catch {
      return [];
    }
  }

  // SESSIONSTORAGE: filtros y datos temporales de la pestaña
  guardarEnSesion(clave: string, valor: unknown): void {
    sessionStorage.setItem(`ct_${clave}`, JSON.stringify(valor));
  }

  obtenerDeSesion<T>(clave: string): T | null {
    const raw = sessionStorage.getItem(`ct_${clave}`);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }
}