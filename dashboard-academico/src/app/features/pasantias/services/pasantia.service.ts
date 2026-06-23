import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EstudianteDatos, ExpedientePasantia, SolicitudTutor, FormularioTutor } from '../models/pasantia.model';

@Injectable({
  providedIn: 'root'
})
export class DatosPasantiaService {
  // Simulando los datos aprobados del paso 1
  datosEstudiante: EstudianteDatos = {
    cedula: '1.234.567',
    nombre: 'Nubia',
    apellido: 'Acosta F.',
    email: 'nubia.acosta@fpuna.edu.py',
    direccion: 'Asunción',
    telefono: '0981-1234567',
    carrera: 'Ingeniería Informática',
    semestre: '2026',
    promedio: '8.5',
    enfasis: 'Desarrollo Web',
    sede: 'Central',
    areaPasantia: 'Desarrollo de software',
    objetivoPasantia: 'Aplicar conocimientos teóricos en un entorno laboral real',
    tipoTramite: 'Solicitar Nota Oficial'
  };
}

@Injectable({
  providedIn: 'root'
})
export class PasantiaService {

  private expedienteActivo = true;

  getExpediente(): Observable<ExpedientePasantia> {
    const expedienteMock: ExpedientePasantia = {
      estadoActual: 'En proceso',
      pasoActivoNombre: 'Solicitud de Pasantía',
      progreso: {
        actual: 1,
        total: 7
      },
      alertaAprobacion: {
        mensaje: 'Tu solicitud fue aprobada',
        detalle: 'Revisá los próximos pasos para continuar con el proceso.'
      },
      pasos: [
        {
          id: 1,
          nombre: 'Solicitud de Pasantía',
          estado: 'completado',
          subtitulo: 'Solicitud aprobada por tutor y director',
          resumen: 'Datos completados y documentos adjuntos.',
          aprobaciones: [
            { rol: 'Tutor', estado: 'Aprobado', nombre: 'Prof. Carlos Villalba Martínez', fecha: '16/06/2026' },
            { rol: 'Director de Carrera', estado: 'Aprobado', nombre: 'Prof. Ana María Ferreiro López', fecha: '16/06/2026' }
          ],
          route: 'solicitud'
        },
        {
          id: 2,
          nombre: 'Sugerencias del Pasante',
          estado: 'activo',
          esActual: true,
          subtitulo: 'Continuá con las sugerencias del pasante',
          resumen: 'Formulario para cargar tus observaciones.',
          route: 'sugerencia'
        },
        {
          id: 3,
          nombre: 'Informe y Satisfacción del pasante',
          estado: 'bloqueado',
          resumen: 'Completá el formulario con tus observaciones y sugerencias.',
          route: 'informe'
        },
        {
          id: 4,
          nombre: 'Evaluación y Satisfacción de la Organización',
          estado: 'bloqueado',
          resumen: 'Coordiná con la empresa, adjuntá los documentos firmados.',
          route: 'informe'
        }
      ]
    };
    return of(expedienteMock);
  }

  iniciarExpediente(): void {
    this.expedienteActivo = true;
  }

  hasExpedienteActivo(): boolean {
    return this.expedienteActivo;
  }

  getSolicitudesTutor(): Observable<SolicitudTutor[]> {
    const solicitudesMock: SolicitudTutor[] = [
      {
        id: 1,
        estudiante: 'Juan Pérez',
        tema: 'Desarrollo de aplicación móvil',
        carrera: 'Ingeniería Informática',
        fecha: '15/06/2026',
        estado: 'Pendiente',
        aprobadoTutor: false,
        aprobadoDirector: false
      },
      {
        id: 2,
        estudiante: 'María González',
        tema: 'Análisis de datos empresariales',
        carrera: 'Análisis de Sistemas',
        fecha: '14/06/2026',
        estado: 'Pendiente',
        aprobadoTutor: false,
        aprobadoDirector: false
      }
    ];
    return of(solicitudesMock);
  }

  getFormulariosTutor(): Observable<FormularioTutor[]> {
    const formulariosMock: FormularioTutor[] = [
      {
        id: 1,
        titulo: 'Formulario de Evaluación Parcial',
        descripcion: 'Evaluación intermedia del progreso del pasante',
        estado: 'Disponible'
      },
      {
        id: 2,
        titulo: 'Reporte de Final de Pasantía',
        descripcion: 'Reporte final del tutor al pasante',
        estado: 'Pendiente'
      }
    ];
    return of(formulariosMock);
  }
}