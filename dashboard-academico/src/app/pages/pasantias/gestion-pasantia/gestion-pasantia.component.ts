import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { PasantiaService } from '../../../services/pasantia.service';
import { ExpedientePasantia, PasoProceso } from '../../../models/pasantia.model';
@Component({
  selector: 'app-gestion-pasantia',
  standalone: false,
  templateUrl: './gestion-pasantia.component.html',
  styleUrls: ['./gestion-pasantia.component.scss']
})
export class GestionPasantiaComponent implements OnInit {
  expediente$!: Observable<ExpedientePasantia>;
  expediente!: ExpedientePasantia;
  progresoPorcentaje = 0;
  formData = {
    nombre: '',
    apellido: '',
    cedula: '',
    email: '',
    telefono: '',
    carrera: '',
    sede: '',
    empresa: '',
    supervisor: '',
    descripcion: ''
  };
  archivos = {
    cv: null as File | null,
    ci: null as File | null
  };

  constructor(private pasantiaService: PasantiaService) {}

  ngOnInit(): void {
    this.expediente$ = this.pasantiaService.getExpediente().pipe(
      tap(exp => {
        this.expediente = exp;
        this.updateProgresoPorcentaje();
      })
    );
  }

  private updateProgresoPorcentaje(): void {
    if (!this.expediente) {
      this.progresoPorcentaje = 0;
      return;
    }
    this.progresoPorcentaje = Math.round((this.expediente.progreso.actual - 1) / this.expediente.progreso.total * 100);
  }

  private refreshExpedienteObservable(): void {
    if (this.expediente) {
      this.expediente$ = of(this.expediente);
    }
  }

  toggleVistaRapida(paso: PasoProceso): void {
    paso.showDetalle = !paso.showDetalle;
  }

  getRouteForPaso(paso: PasoProceso): string[] {
    return paso.route ? ['/pasantias', paso.route] : ['/pasantias', 'gestionar'];
  }

  completarAhora(paso: any): void {
    window.location.href = '/pasantias/solicitud';
  }

  onFileSelected(event: Event, tipo: 'cv' | 'ci'): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      if (file.size > 5 * 1024 * 1024) {
        this.showSnackbar('El archivo supera los 5MB');
        return;
      }
      this.archivos[tipo] = file;
    }
  }

  enviarSolicitud(): void {
    if (!this.formData.nombre || !this.formData.apellido || !this.formData.cedula || !this.formData.email || !this.formData.carrera || !this.formData.empresa || !this.formData.supervisor || !this.archivos.cv || !this.archivos.ci) {
      this.showSnackbar('Completá todos los campos obligatorios y adjuntá CV y copia de CI');
      return;
    }

    if (!this.expediente) {
      this.showSnackbar('No se pudo procesar la solicitud en este momento');
      return;
    }

    console.log('Solicitud de pasantía:', this.formData, this.archivos);

    this.pasantiaService.iniciarExpediente();
    this.expediente.pasos = this.expediente.pasos.map((paso: PasoProceso) => {
      if (paso.id === 1) {
        return {
          ...paso,
          estado: 'completado',
          subtitulo: 'Solicitud aprobada por tutor y director',
          aprobaciones: [
            { rol: 'Tutor', estado: 'Aprobado', nombre: 'Prof. Carlos Villalba Martínez', fecha: '16/06/2026' },
            { rol: 'Director de Carrera', estado: 'Aprobado', nombre: 'Prof. Ana María Ferreiro López', fecha: '16/06/2026' }
          ]
        };
      }
      if (paso.id === 2) {
        return { ...paso, estado: 'activo', esActual: true, subtitulo: 'Continuá con las sugerencias del pasante' };
      }
      return { ...paso, estado: 'activo' };
    });

    this.expediente.estadoActual = 'Aprobación recibida';
    this.expediente.pasoActivoNombre = this.expediente.pasos[1]?.nombre || 'Sugerencias del Pasante';
    this.expediente.progreso.actual = Math.min(this.expediente.progreso.total, 2);
    this.updateProgresoPorcentaje();
    this.refreshExpedienteObservable();

    this.showSnackbar('Solicitud enviada correctamente');
  }

  private showSnackbar(message: string): void {
    const snack = document.createElement('div');
    snack.textContent = message;
    snack.style.cssText = `
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
      background: #323232; color: #fff; padding: 12px 24px;
      border-radius: 6px; font-size: 14px; z-index: 9999;
      animation: fadeIn 0.2s ease;
    `;
    document.body.appendChild(snack);
    setTimeout(() => snack.remove(), 2500);
  }
}
