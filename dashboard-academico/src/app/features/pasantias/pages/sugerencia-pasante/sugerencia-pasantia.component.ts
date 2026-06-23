import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { DatosPasantiaService } from '../../services/pasantia.service';

@Component({
  standalone: false,
  selector: 'app-sugerencia-pasantia',
  templateUrl: './sugerencia-pasantia.component.html',
  styleUrls: ['./sugerencia-pasante.component.css']
})

export class SugerenciaPasantiaComponent implements OnInit {
  @ViewChild('stepper') stepper!: MatStepper;

  // Datos que se autocompletarán
  perfil: any;

  // Nuevos campos a rellenar en este formulario
  organizacion: string = '';
  
  // Asignaturas a mejorar (Las tratamos como un array para el prototipo)
  asignaturas = [
    { nombre: '', aspectos: '' },
    { nombre: '', aspectos: '' },
    { nombre: '', aspectos: '' }
  ];

  tematicasSugeridas: string = '';
  experienciaExigencias: string = '';

  // Encuesta final (Checkboxes)
  orientacionTutor = {
    leOriento: false,
    noLeOriento: false,
    acompanoTodoMomento: false,
    soloAlInicio: false,
    soloAlFinal: false,
    sugerioCursos: false,
    motivoTrabajo: false,
    otros: ''
  };

  // Propiedades de la funcionalidad de sugerencias (si se necesitan)
  sugerencia = {
    titulo: '',
    descripcion: '',
    tipo: 'mejora' as const
  };

  loading = false;
  enviado = false;

  constructor(private datosService: DatosPasantiaService) {}

  ngOnInit() {
    // Al iniciar, traemos automáticamente los datos del servicio
    this.perfil = this.datosService.datosEstudiante;
  }

  enviarFormulario() {
    console.log('Formulario enviado con los siguientes datos:');
    // Aquí puedes hacer un console.log para ver cómo se estructuran tus datos al enviar
    console.log('Datos del Prototipo enviados:', {
      ...this.perfil, // Datos autocompletados
      organizacion: this.organizacion,
      asignaturas: this.asignaturas,
      tematicasSugeridas: this.tematicasSugeridas,
      experienciaExigencias: this.experienciaExigencias,
      encuestaTutor: this.orientacionTutor
    });
    alert('Formulario de Sugerencias enviado con éxito (Simulado)');
  }

  guardar(): void {
    if (!this.sugerencia.titulo || !this.sugerencia.descripcion) {
      alert('Completa los campos');
      return;
    }

    this.loading = true;

    // simulación de backend (prototipo)
    setTimeout(() => {
      console.log('Sugerencia enviada:', this.sugerencia);

      this.enviado = true;
      this.loading = false;

      // reset opcional
      this.sugerencia = {
        titulo: '',
        descripcion: '',
        tipo: 'mejora'
      };
    }, 800);
  }

  limpiar(): void {
    this.sugerencia = {
      titulo: '',
      descripcion: '',
      tipo: 'mejora'
    };
  }
}