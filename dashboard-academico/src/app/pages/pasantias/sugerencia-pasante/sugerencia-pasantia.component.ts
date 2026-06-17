import { Component } from '@angular/core';

@Component({
standalone: false,
selector: 'app-sugerencia-pasantia',
templateUrl: './sugerencia-pasantia.component.html'
})
export class SugerenciaPasantiaComponent {

  sugerencia = {
    titulo: '',
    descripcion: '',
    tipo: 'mejora'
  };

  loading = false;
  enviado = false;

  constructor() {}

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

