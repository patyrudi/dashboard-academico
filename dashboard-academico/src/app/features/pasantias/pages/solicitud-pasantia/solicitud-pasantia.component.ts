import { Component, ViewChildren, QueryList } from '@angular/core';

// 1. Importamos las interfaces normales
import { SolicitudPasantia, DocumentoRequerido } from '../../models/pasantia.model';

// 2. Importamos los tipos específicos usando la palabra clave 'type' (Esto le encanta a TypeScript)
import type { CarreraFPUNA, SedeFPUNA, TipoTramite } from '../../models/pasantia.model';
@Component({
  selector: 'app-solicitud-pasantia',
  templateUrl: './solicitud-pasantia.component.html',
  styleUrls: ['./solicitud-pasantia.component.css'],
  standalone: false
})
export class SolicitudPasantiaComponent {
  currentStep: number = 0;
  steps: string[] = ['Estudiante', 'Organización', 'Tutor', 'Documentos'];

  @ViewChildren('fileInput') fileInputs!: QueryList<HTMLInputElement>;
  
  // Variables de control de estado para la búsqueda por cédula
  studentChecked: boolean = false;
  studentLoaded: boolean = false;
  studentNotFound: boolean = false;
  
  // Variables para las alertas dinámicas (Toast)
  showToast: boolean = false;
  toastMsg: string = '';

  // LISTAS PARA LOS SELECCIONABLES (SELECTS DE LA FPUNA)
  listaCarreras: CarreraFPUNA[] = [
    'Ingeniería Informática', 
    'Licenciatura en Ciencias Informáticas',
    'Ingeniería en Electrónica'

  ];

  listaSedes: SedeFPUNA[] = ['Central', 'Villarrica', 'Coronel Oviedo' as SedeFPUNA];
  listaTramites: TipoTramite[] = ['Solicitar Nota Oficial', 'Ya trabajo en la organización'];

  // Diccionario que relaciona cada carrera con sus énfasis correspondientes
  enfasissPorCarrera: Record<string, string[]> = {
    'Licenciatura en Ciencias Informáticas': ['Gestión de Empresas de TI', 'Tecnología y Desarrollo'],
    'Ingeniería Informática': ['Ingeniería de Software', 'Sistemas de Computación'],
    'Análisis de Sistemas': ['Redes y Comunicaciones', 'Base de Datos'],
    'Ingeniería en Electrónica': ['Sistemas Digitales', 'Control e Instrumentación']
  };

  // El formData real tipado con la interfaz del Modelo
  formData: SolicitudPasantia = {
    estudiante: { 
      cedula: '', nombre: '', apellido: '', email: '', telefono: '', 
      direccion: '', carrera: '', sede: '', semestre: '', promedio: '', 
      enfasis: '', areaPasantia: '', objetivoPasantia: '', tipoTramite: '' 
    },
    empresa: { 
      nombreEmpresa: '', direccion: '', ciudad: '', telefono: '', 
      email: '', nombreDirectivo: '', cargoDirectivo: '', 
      nombreContacto: '', cargoContacto: '', horasPasantia: ''  
    },
    tutor: { 
      nombre: '', apellido: '', asignatura: '', telefono: '' 
    },
  };

  // Lista de documentos requeridos usando el molde del modelo
  documentos: DocumentoRequerido[] = [
    { nombre: 'Cédula de Identidad (PDF)', descripcion: 'Escaneado legible frente y dorso', archivo: null, subido: false },
    { nombre: 'Currículum Vitae (PDF)', descripcion: 'CV actualizado con foto', archivo: null, subido: false },
    { nombre: 'Constancia Laboral (PDF)', descripcion: 'Constancia Laboral Actualizada', archivo: null, subido: false }
  ];

  // Getter inteligente que devuelve los énfasis de la carrera seleccionada actualmente
  get listaEnfasisActual(): string[] {
    const carreraSeleccionada = this.formData.estudiante.carrera;
    return carreraSeleccionada ? this.enfasissPorCarrera[carreraSeleccionada] || [] : [];
  }

  // Limpia el énfasis si el alumno cambia de carrera para evitar datos inconsistentes
  onCarreraChange(): void {
    this.formData.estudiante.enfasis = '';
  }

  // Función para simular la base de datos de la FPUNA
  buscarEstudiante(): void {
    const ced = this.formData.estudiante.cedula?.trim();
    if (!ced) return;

    const base: Record<string, { nombre: string; apellido: string; carrera: CarreraFPUNA; sede: SedeFPUNA }> = {
      '1234567': { nombre: 'Juan', apellido: 'Pérez', carrera: 'Ingeniería Informática', sede: 'Central' },
      '7654321': { nombre: 'María', apellido: 'González', carrera: 'Licenciatura en Ciencias Informáticas', sede: 'Villarrica' }
    };

    const found = base[ced];
    this.studentChecked = true;
    
    if (found) {
      this.formData.estudiante.nombre = found.nombre;
      this.formData.estudiante.apellido = found.apellido;
      this.formData.estudiante.carrera = found.carrera;
      this.formData.estudiante.sede = found.sede;
      
      // Ejecutamos el cambio de carrera para resetear énfasis por si acaso
      this.onCarreraChange();
      
      this.studentLoaded = true;
      this.studentNotFound = false;
      this.showToastMsg('Datos del estudiante cargados automáticamente.');
    } else {
      this.studentLoaded = false;
      this.studentNotFound = true;
    }
  }

  // Validación automatizada e inteligente por pasos utilizando JavaScript moderno
  stepValidAt(stepIndex: number): boolean {
    switch (stepIndex) {
      case 0:
        return Object.values(this.formData.estudiante).every(valor => valor.trim() !== '');
      
      case 1:
        return Object.values(this.formData.empresa).every(valor => valor.trim() !== '');
      
      case 2:
        return Object.values(this.formData.tutor).every(valor => valor.trim() !== '');
      
      case 3:
        return this.documentos.every((d) => d.subido);
        
      default:
        return false;
    }
  }

  // Control de subida de archivos (Límite 5MB)
  onFileSelected(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.size > 5 * 1024 * 1024) {
        this.showToastMsg('El archivo supera los 5MB');
        return;
      }
      this.documentos[index].archivo = file;
      this.documentos[index].subido = true;
    }
  }

  // Métodos auxiliares de navegación entre pasos
  isFormValid(): boolean { return this.steps.every((_, index) => this.stepValidAt(index)); }
  stepValid(): boolean { return this.stepValidAt(this.currentStep); }
  goToStep(stepIndex: number): void { this.currentStep = stepIndex; }
  prevStep(): void { if (this.currentStep > 0) this.currentStep -= 1; }
  
  nextStep(): void {
    if (this.currentStep < this.steps.length - 1 && this.stepValid()) {
      this.currentStep += 1;
    }
  }

  showToastMsg(msg: string): void {
    this.toastMsg = msg;
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 4000);
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      this.showToastMsg('¡Solicitud enviada con éxito!');
      console.log('Datos estructurados listos para enviar al Backend:', this.formData, this.documentos);
    } else {
      this.showToastMsg('Por favor completa todos los campos requeridos.');
    }
  }
}