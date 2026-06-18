import { Component } from '@angular/core';

@Component({
  selector: 'app-reglamento',
  standalone: false,
  template: `
    <div class="placeholder-page">
      <span class="material-icons placeholder-icon">menu_book</span>
      <h2>Reglamento de Pasantías</h2>
      <p>El contenido del reglamento estará disponible próximamente.</p>
      <a [routerLink]="['/pasantias','gestionar']" class="btn-volver">← Volver a Gestionar</a>
    </div>
  `,
  styles: [`
    .placeholder-page {
      display: flex; flex-direction: column; align-items: center;
      justify-content: center; min-height: 60vh;
      background: #fff; border-radius: 10px; border: 1px solid #E5E7EB;
      padding: 48px; text-align: center; gap: 12px;
    }
    .placeholder-icon { font-size: 48px; color: #D1D5DB; }
    h2 { font-size: 18px; font-weight: 600; color: #374151; margin: 0; }
    p  { font-size: 14px; color: #6B7280; margin: 0; }
    .btn-volver {
      margin-top: 8px; color: #2D3B8E; font-size: 14px;
      text-decoration: none; font-weight: 500;
    }
    .btn-volver:hover {
      text-decoration: underline;
    }
  `]
})
export class ReglamentoComponent {}
