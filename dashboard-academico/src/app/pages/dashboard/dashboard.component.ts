import { Component, inject } from '@angular/core';

import { AccessService } from '../../services/access.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private readonly accessService = inject(AccessService);

  readonly accesses$ = this.accessService.getAccesses$();
}
