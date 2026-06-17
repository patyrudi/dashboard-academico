export type PasoEstado = 'completado' | 'activo' | 'bloqueado';

export interface AprobacionDetalle {
  rol: string;
  estado: string;
  nombre: string;
  fecha: string;
}

export interface PasoProceso {
  id: number;
  nombre: string;
  estado: PasoEstado;
  subtitulo?: string;
  resumen?: string;
  aprobaciones?: AprobacionDetalle[];
  esActual?: boolean;
  showDetalle?: boolean;
  route?: string;
}

export interface SolicitudTutor {
  id: number;
  estudiante: string;
  carrera: string;
  fecha: string;
  estado: string;
  tema: string;
  aprobadoTutor: boolean;
  aprobadoDirector: boolean;
  showDetalle?: boolean;
}

export interface FormularioTutor {
  id: number;
  titulo: string;
  descripcion: string;
  estado: string;
  showDetalle?: boolean;
}

export interface ExpedientePasantia {
  estadoActual: string;
  pasoActivoNombre: string;
  progreso: { actual: number; total: number };
  pasos: PasoProceso[];
  alertaAprobacion?: {
    mensaje: string;
    detalle: string;
  };
}
