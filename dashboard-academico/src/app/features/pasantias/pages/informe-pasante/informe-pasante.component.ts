import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { DatosPasantiaService } from '../../services/pasantia.service';

@Component({
  standalone: false,
  selector: 'app-informe-pasante',
  templateUrl: './informe-pasante.component.html',
  styleUrls: ['./informe-pasante.component.css']
})

export class InformePasanteComponent implements OnInit {
  @ViewChild('stepper') stepper!: MatStepper;

  // Datos que se autocompletarán
  perfil: any;

  // Datos de la organización (pre-cargados)
  organizacion = {
    nombre: 'Empresa Tech Solutions',
    telefono: '021-123456'
  };

  // Campos editables del estudiante
  fechaInicio: string = '';
  fechaFin: string = '';
  horasPasantia: number | null = null;
  principalesActividades: string = '';
  experienciaPasantia: string = '';

  loading = false;
  enviado = false;

  // Selector de dimensión activa en la encuesta
  dimensionActiva: string = 'A';

  constructor(private datosService: DatosPasantiaService) {}

  ngOnInit() {
    // Al iniciar, traemos automáticamente los datos del servicio
    this.perfil = this.datosService.datosEstudiante;
  }

  enviarFormulario() {
    console.log('Formulario enviado con los siguientes datos:');
    console.log('Datos del Informe del Pasante enviados:', {
      ...this.perfil,
      organizacion: this.organizacion,
      fechaInicio: this.fechaInicio,
      fechaFin: this.fechaFin,
      horasPasantia: this.horasPasantia,
      principalesActividades: this.principalesActividades,
      experienciaPasantia: this.experienciaPasantia
    });
    alert('Formulario de Informe del Pasante enviado con éxito (Simulado)');
  }

  // ── Lógica para Encuesta de Satisfacción (Paso 2) ──
  respuestas: { [key: string]: number } = {};

  dimensiones = {
    acompanamiento: {
      titulo: 'Acompañamiento y gestión institucional FP-UNA',
      preguntas: [
        'Recibí información clara y oportuna sobre el proceso de la pasantía.',
        'Mi tutor orientador de pasantía respondió a mis consultas o necesidades.',
        'Fui convocado/a a reuniones para el seguimiento de mi pasantía.'
      ]
    },
    organizacion: {
      titulo: 'Organización receptora',
      preguntas: [
        'Me brindaron una inducción general y específica.',
        'Conté con supervisión y orientación durante la pasantía.',
        'Las tareas asignadas se relacionaron con mi área de formación.',
        'El ambiente de trabajo fue favorable para mi aprendizaje.'
      ]
    },
    desarrollo: {
      titulo: 'Desarrollo personal y profesional',
      preguntas: [
        'Apliqué conocimientos adquiridos en la carrera.',
        'Desarrollé habilidades blandas (comunicación, trabajo en equipo, etc.).',
        'Identifiqué problemas reales que podrían servir como base para mi trabajo de grado o investigación.',
        'Esta experiencia me preparó para ingresar al mundo laboral.'
      ]
    },
    autoevaluacion: {
      titulo: 'Cumplimiento de responsabilidades propias (Autoevaluación)',
      preguntas: [
        'Cumplí con las normas de la FP-UNA y de la organización receptora.',
        'Asistí puntualmente y cumplí con mis horarios.',
        'Fui responsable y eficiente en el cumplimiento de mis tareas.',
        'Mantuve una actitud ética y profesional durante todo el proceso.'
      ]
    }
  };

  loMejor: string = '';
  aspectosMejorar: string = '';
  recomendaciones: string = '';

  seleccionarRespuesta(preguntaKey: string, valor: number) {
    this.respuestas[preguntaKey] = valor;
  }

  getRespuesta(preguntaKey: string): number | null {
    return this.respuestas[preguntaKey] || null;
  }

  puedeEnviarEncuesta(): boolean {
    const todasPreguntas = Object.keys(this.respuestas).length === 15;
    const todosCampos = this.loMejor.trim() !== '' && this.aspectosMejorar.trim() !== '' && this.recomendaciones.trim() !== '';
    return todasPreguntas && todosCampos;
  }

  enviarEncuesta() {
    if (!this.puedeEnviarEncuesta()) {
      alert('Por favor complete todas las preguntas antes de enviar.');
      return;
    }
    console.log('Encuesta de Satisfacción enviada:', {
      estudiante: this.perfil,
      respuestas: this.respuestas,
      loMejor: this.loMejor,
      aspectosMejorar: this.aspectosMejorar,
      recomendaciones: this.recomendaciones
    });
    alert('Encuesta de Satisfacción enviada con éxito (Simulado)');
  }
}
