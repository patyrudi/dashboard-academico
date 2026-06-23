// ==========================================
// 1. MODELOS PARA EL FORMULARIO DE SOLICITUD
// ==========================================

export type TipoTramite = 'Solicitar Nota Oficial' | 'Ya trabajo en la organización';
export type CarreraFPUNA = 'Ingeniería Informática' | 'Licenciatura en Ciencias Informáticas' | 'Ingeniería en Electrónica';
export type SedeFPUNA = 'Central' | 'Villarrica' | 'Coronel Oviedo';

export interface EstudianteDatos {
  cedula: string;
  nombre: string;
  apellido: string;
  email: string;
  direccion: string;
  telefono: string;
  carrera: CarreraFPUNA | '';
  semestre: string;
  promedio: string;
  enfasis: string;  
  sede: SedeFPUNA | '';
  areaPasantia: string;
  objetivoPasantia: string;
  tipoTramite: TipoTramite | '';
  
}

export interface EmpresaDatos {
  nombreEmpresa: string;
  horasPasantia: string;
  direccion: string;
  ciudad: string;
  telefono: string;
  email: string;
  nombreDirectivo: string;
  cargoDirectivo: string;
  nombreContacto: string;
  cargoContacto: string;
}


export interface TutorDatos { nombre: string; apellido: string; asignatura: string; telefono: string; }


export interface SolicitudPasantia {
  estudiante: EstudianteDatos;
  empresa: EmpresaDatos;
  tutor: TutorDatos;
}

export interface DocumentoRequerido {
  nombre: string;
  descripcion: string;
  archivo: File | null;
  subido: boolean;
}

// ==========================================
// 2. MODELOS PARA LA GESTIÓN (DASHBOARD)
// ==========================================
export interface DashboardPasantia {
  estadoActual: string;       
  pasoActive: string;         
  pasosCompletados: number;   
  pasosTotales: number;       
  porcentajeProgreso: number; 
}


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
  forms?: { label: string }[];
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