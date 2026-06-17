import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AccessFilter } from '../../models/access.model';
import { AccessService } from '../../services/access.service';
import { SidebarService } from '../../services/sidebar.service';
import { SnackbarService } from '../../services/snackbar.service';

interface SidebarItem {
  icon: string;
  label: string;
  action: 'navigate' | 'filter' | 'placeholder';
  route?: string;
  filter?: AccessFilter;
  placeholderMessage?: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly sidebarService = inject(SidebarService);
  readonly accessService = inject(AccessService);
  private readonly router = inject(Router);
  private readonly snackbarService = inject(SnackbarService);

  readonly isOpen$ = this.sidebarService.isOpen$;
  readonly activeFilter$ = this.accessService.getActiveFilter$();

  readonly mainItems: SidebarItem[] = [
    { icon: 'home', label: 'Inicio', action: 'navigate', route: '/' },
    { icon: 'grid_view', label: 'Todos', action: 'filter', filter: 'all' },
    { icon: 'star', label: 'Favoritos', action: 'filter', filter: 'favorites' },
  ];

  readonly filterItems: SidebarItem[] = [
    { icon: 'filter_academico', label: 'Academico', action: 'filter', filter: 'Academico' },
    { icon: 'filter_servicios', label: 'Servicios', action: 'filter', filter: 'Servicios' },
  ];

  readonly bottomItems: SidebarItem[] = [
    { icon: 'settings', label: 'Configuracion', action: 'placeholder', placeholderMessage: 'Proximamente' },
    { icon: 'logout', label: 'Cerrar sesion', action: 'placeholder', placeholderMessage: 'Sesion cerrada' },
  ];

  isItemActive(item: SidebarItem, activeFilter: AccessFilter | null): boolean {
    if (item.action === 'navigate' && item.route === '/') {
      return activeFilter === 'all' && this.router.url === '/';
    }
    if (item.action === 'filter' && item.filter) {
      return activeFilter === item.filter;
    }
    return false;
  }

  onItemClick(item: SidebarItem): void {
    switch (item.action) {
      case 'navigate':
        this.accessService.setFilter('all');
        this.router.navigate([item.route ?? '/']);
        break;
      case 'filter':
        if (item.filter) {
          this.accessService.setFilter(item.filter);
          this.router.navigate(['/']);
        }
        break;
      case 'placeholder':
        this.snackbarService.show(item.placeholderMessage ?? 'Proximamente');
        break;
    }
  }
}
