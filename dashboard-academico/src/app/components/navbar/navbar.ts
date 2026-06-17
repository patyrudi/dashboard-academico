import { Component, inject } from '@angular/core';

import { AccessService } from '../../services/access.service';
import { SidebarService } from '../../services/sidebar.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly sidebarService = inject(SidebarService);
  private readonly accessService = inject(AccessService);
  private readonly snackbarService = inject(SnackbarService);

  searchTerm = '';

  toggleSidebar(): void {
    this.sidebarService.toggle();
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.accessService.setSearchTerm(value);
  }

  onSettingsClick(): void {
    this.snackbarService.show('Proximamente');
  }

  onLogoutClick(): void {
    this.snackbarService.show('Sesion cerrada');
  }
}
