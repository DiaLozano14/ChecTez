export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  rol: 'pasajero' | 'chofer' | 'admin';
}

export interface Ruta {
  id: number;
  nombre: string;
  origen: string;
  destino: string;
  tarifa: number;
  color: string;
  activa: boolean;
}

export interface Unidad {
  id: number;
  numeroEconomico: string;
  placas: string;
  rutaId: number;
  nombreRuta?: string;
  choferId: number;
  enServicio: boolean;
}

export interface CoordenadaCombi {
  unidadId: number;
  numeroEconomico: string;
  ruta: string;
  lat: number;
  lng: number;
  hora: string;
}

export interface Incidencia {
  id: number;
  unidadId: number;
  usuarioId: number;
  tipo: 'Retraso' | 'Trafico' | 'Desvio' | 'Falla';
  descripcion: string;
  fechaHora: string;
  estado: 'Activa' | 'Resuelta';
}