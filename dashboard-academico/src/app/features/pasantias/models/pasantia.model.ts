export interface Progreso {
  actual: number;
  total: number;
}

export interface Aprobacion {
  rol: string;
  estado: string;
  nombre: string;
  fecha: string;
}

export interface PasoProceso {
  id: number;
  nombre: string;
  estado: 'completado' | 'activo' | 'bloqueado';
  subtitulo?: string;
  resumen?: string;
  showDetalle?: boolean;
  esActual?: boolean;
  aprobaciones?: Aprobacion[];
  route?: string;
}

export interface AlertaAprobacion {
  mensaje: string;
  detalle: string;
}

export interface ExpedientePasantia {
  estadoActual: string;
  pasoActivoNombre: string;
  progreso: Progreso;
  alertaAprobacion?: AlertaAprobacion;
  pasos: PasoProceso[];
}

export interface SolicitudTutor {
  id: number;
  estudiante: string;
  tema: string;
  carrera: string;
  fecha: string;
  estado: string;
  aprobadoTutor: boolean;
  aprobadoDirector: boolean;
  showDetalle?: boolean;
}

export interface FormularioTutor {
  id: number;
  titulo: string;
  descripcion: string;
  estado: string;
}