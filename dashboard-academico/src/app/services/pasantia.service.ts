import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ExpedientePasantia, SolicitudTutor, FormularioTutor } from '../models/pasantia.model';

@Injectable({ providedIn: 'root' })
export class PasantiaService {
  private expedienteActivo = false;

  hasExpedienteActivo(): boolean {
    return this.expedienteActivo;
  }

  iniciarExpediente(): void {
    this.expedienteActivo = true;
  }

  getExpediente(): Observable<ExpedientePasantia> {
    return of({
      estadoActual: 'En trámite',
      pasoActivoNombre: 'Solicitud Pasantía',
      progreso: { actual: 1, total: 7 },
      pasos: [
        {
          id: 1,
          nombre: 'Solicitud Pasantía',
          estado: 'activo',
          esActual: true,
          subtitulo: 'Hacé click para abrir y completar el formulario',
          resumen: 'Enviá tu solicitud con CV y copia de CI para iniciar la aprobación.',
          aprobaciones: [],
          route: 'solicitud'
        },
        { id: 2, nombre: 'Sugerencias del Pasante', estado: 'bloqueado', resumen: 'Compartí tus ideas sobre la experiencia de pasantía.', route: 'sugerencia' },
        { id: 3, nombre: 'Evaluación de la Organización', estado: 'bloqueado', resumen: 'Evaluá la empresa donde realizaste la pasantía.', route: 'evaluacion' },
        { id: 4, nombre: 'Informe de Pasantía', estado: 'bloqueado', resumen: 'Completá el informe final con las actividades realizadas.', route: 'informe' },
        { id: 5, nombre: 'Encuestas de Satisfacción', estado: 'bloqueado', resumen: 'Respondé las encuestas de satisfacción del programa.' },
        { id: 6, nombre: 'Seguimiento Pasantía', estado: 'bloqueado', subtitulo: 'Responsabilidad del tutor al finalizar', resumen: 'El tutor hace seguimiento de tu desempeño.' },
        { id: 7, nombre: 'Expediente Final', estado: 'bloqueado', subtitulo: 'Responsabilidad de coordinación', resumen: 'Revisión final del expediente para cerrar el trámite.' }
      ]
    });
  }

  getSolicitudesTutor(): Observable<SolicitudTutor[]> {
    return of([
      {
        id: 1,
        estudiante: 'Juan Pérez López',
        carrera: 'Ingeniería Informática',
        fecha: '15/06/2026',
        estado: 'Pendiente revisión',
        tema: 'Solicitud de pasantía con adjuntos CV y CI',
        aprobadoTutor: false,
        aprobadoDirector: false
      },
      {
        id: 2,
        estudiante: 'María Gómez Silva',
        carrera: 'Licenciatura en Ciencias Informáticas',
        fecha: '13/06/2026',
        estado: 'Pendiente revisión',
        tema: 'Solicitud de pasantía en empresa tecnológica',
        aprobadoTutor: false,
        aprobadoDirector: false
      }
    ]);
  }

  getFormulariosTutor(): Observable<FormularioTutor[]> {
    return of([
      {
        id: 1,
        titulo: 'Formulario de aprobación tutor',
        descripcion: 'Documento donde el tutor aprueba la solicitud del estudiante.',
        estado: 'Activo'
      },
      {
        id: 2,
        titulo: 'Informe de seguimiento',
        descripcion: 'Formulario para registrar el seguimiento de la pasantía.',
        estado: 'Disponible'
      },
      {
        id: 3,
        titulo: 'Evaluación final',
        descripcion: 'Formulario para evaluar el desempeño del pasante al finalizar.',
        estado: 'Disponible'
      }
    ]);
  }
}
