import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-pasantias-shell',
  standalone: false,
  templateUrl: './pasantias-shell.component.html',
  styleUrls: ['./pasantias-shell.component.scss']
})
export class PasantiasShellComponent {
  sidebarOpen = false;

  menuItems = [
    {
      section: 'INFORMACIÓN',
      items: [
        { label: 'Reglamento de pasantías', icon: 'menu_book', route: 'reglamento' }
      ]
    },
    {
      section: 'MIS TRÁMITES',
      items: [
        { label: 'Gestionar Pasantía', icon: 'inventory_2', route: 'gestionar' },
        { label: 'Solicitud Pasantía', icon: 'description', route: 'solicitud' },
        { label: 'Sugerencia del Pasante', icon: 'description', route: 'sugerencia' },
        { label: 'Evaluación de la Organización', icon: 'description', route: 'evaluacion' },
        { label: 'Informe de Pasantía', icon: 'description', route: 'informe' }
      ]
    },
    {
      section: 'PANELES',
      items: [
        { label: 'Panel Tutor', icon: 'visibility', route: 'tutor' },
        { label: 'Panel Coordinación', icon: 'group', route: 'coordinacion' },
        { label: 'Panel Administración', icon: 'admin_panel_settings', route: 'admin' }
      ]
    }
  ];

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeSidebar();
  }
}
