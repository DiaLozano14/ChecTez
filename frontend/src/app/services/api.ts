import { Injectable, inject, signal } from '@angular/core';
import { Incidencia, Ruta, Unidad, Usuario } from '../models/checktez';
import { Storage } from './storage';

@Injectable({ providedIn: 'root' })
export class Api {
  private readonly storage = inject(Storage);
  readonly baseUrl = 'http://localhost:5063/api';

  readonly rutas = signal<Ruta[]>([]);
  readonly unidades = signal<Unidad[]>([]);
  readonly incidencias = signal<Incidencia[]>([]);
  readonly cargando = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  private headers(): HeadersInit {
    const token = this.storage.obtenerTokenCookie();
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
  }

  async cargarRutas(): Promise<void> {
    this.cargando.set(true);
    this.error.set(null);
    try {
      const res = await fetch(`${this.baseUrl}/rutas`);
      if (!res.ok) throw new Error(`Error ${res.status} al obtener rutas`);
      this.rutas.set(await res.json());
    } catch (err: any) {
      this.error.set(err.message || 'No se pudieron cargar las rutas');
    } finally {
      this.cargando.set(false);
    }
  }

  async cargarUnidades(): Promise<void> {
    try {
      const res = await fetch(`${this.baseUrl}/unidades`);
      if (!res.ok) throw new Error(`Error ${res.status} al obtener unidades`);
      this.unidades.set(await res.json());
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar unidades');
    }
  }

  async cargarIncidencias(): Promise<void> {
    try {
      const res = await fetch(`${this.baseUrl}/incidencias`);
      if (!res.ok) throw new Error(`Error ${res.status} al obtener incidencias`);
      this.incidencias.set(await res.json());
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar incidencias');
    }
  }

  async crearIncidencia(payload: Omit<Incidencia, 'id' | 'fechaHora' | 'estado'>): Promise<boolean> {
    this.error.set(null);
    try {
      const res = await fetch(`${this.baseUrl}/incidencias`, {
        method: 'POST',
        headers: this.headers(),
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('No se pudo registrar la incidencia');
      const creada: Incidencia = await res.json();
      this.incidencias.update((lista) => [creada, ...lista]);
      return true;
    } catch (err: any) {
      this.error.set(err.message || 'Error de red al enviar incidencia');
      return false;
    }
  }

  async login(correo: string, password: string): Promise<boolean> {
    this.error.set(null);
    try {
      const res = await fetch(`${this.baseUrl}/usuarios/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, password })
      });
      if (!res.ok) throw new Error('Credenciales incorrectas');
      const data: { usuario: Usuario; token: string } = await res.json();
      this.storage.guardarSesionCookie(data.usuario, data.token);
      return true;
    } catch (err: any) {
      this.error.set(err.message || 'Error al iniciar sesión');
      return false;
    }
  }

  async registrar(nombre: string, correo: string, password: string, rol: 'pasajero' | 'chofer'): Promise<boolean> {
    this.error.set(null);
    try {
      const res = await fetch(`${this.baseUrl}/usuarios/registro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo, password, rol })
      });
      if (!res.ok) throw new Error('No se pudo completar el registro');
      return true;
    } catch (err: any) {
      this.error.set(err.message || 'Error de conexión al registrar');
      return false;
    }
  }
}