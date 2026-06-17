import { Component, inject } from '@angular/core';
import { map } from 'rxjs';

import { AccessFilter, AccessOrder } from '../../models/access.model';
import { AccessService } from '../../services/access.service';

interface FilterChip {
  label: string;
  value: AccessFilter;
}

@Component({
  selector: 'app-filter-bar',
  standalone: false,
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.scss',
})
export class FilterBar {
  private readonly accessService = inject(AccessService);

  readonly activeFilter$ = this.accessService.getActiveFilter$();
  readonly activeOrder$ = this.accessService.getOrder$();
  readonly count$ = this.accessService
    .getAccesses$()
    .pipe(map((accesses) => accesses.length));

  readonly chips: FilterChip[] = [
    { label: 'Todos', value: 'all' },
    { label: 'Academico', value: 'Academico' },
    { label: 'Servicios', value: 'Servicios' },
    { label: 'Favoritos', value: 'favorites' },
  ];

  setFilter(filter: AccessFilter): void {
    this.accessService.setFilter(filter);
  }

  setOrder(order: AccessOrder): void {
    this.accessService.setOrder(order);
  }
}
