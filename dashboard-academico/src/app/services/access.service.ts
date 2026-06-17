import { Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
} from 'rxjs';

import {
  Access,
  AccessFilter,
  AccessOrder,
} from '../models/access.model';

const INITIAL_ACCESSES: Access[] = [
  {
    id: 1,
    title: 'Cursos CIT',
    category: 'Academico',
    iconColor: '#EDE7F6',
    iconName: 'play_arrow',
    isFavorite: false,
    route: '/acceso/cursos-cit',
  },
  {
    id: 2,
    title: 'Egresados',
    category: 'Academico',
    iconColor: '#EDE7F6',
    iconName: 'school',
    isFavorite: false,
    route: '/acceso/egresados',
  },
  {
    id: 3,
    title: 'Evaluacion de Desempeño Docente',
    category: 'Academico',
    iconColor: '#E8F5E9',
    iconName: 'fact_check',
    isFavorite: false,
    route: '/acceso/evaluacion-docente',
  },
  {
    id: 4,
    title: 'Inscripciones de Laboratorios',
    category: 'Academico',
    iconColor: '#E3F2FD',
    iconName: 'science',
    isFavorite: false,
    route: '/acceso/inscripciones-lab',
  },
  {
    id: 5,
    title: 'EALU CNC',
    category: 'Servicios',
    iconColor: '#FFF3E0',
    iconName: 'manage_accounts',
    isFavorite: false,
    route: '/acceso/ealu-cnc',
  },
  {
    id: 6,
    title: 'Facultad Politécnica',
    category: 'Servicios',
    iconColor: '#E3F2FD',
    iconName: 'language',
    isFavorite: false,
    route: '/acceso/facultad-politecnica',
  },
  {
    id: 7,
    title: 'Pasantías FP-UNA',
    category: 'Academico',
    iconColor: '#EDE7F6',
    iconName: 'work',
    isFavorite: false,
    route: '/pasantias/login',
  },
];

@Injectable({ providedIn: 'root' })
export class AccessService {
  private readonly accessesSubject = new BehaviorSubject<Access[]>(
    structuredClone(INITIAL_ACCESSES)
  );
  private readonly filterSubject = new BehaviorSubject<AccessFilter>('all');
  private readonly orderSubject = new BehaviorSubject<AccessOrder>('default');
  private readonly searchSubject = new BehaviorSubject<string>('');
  private previousFilter: AccessFilter = 'all';

  private readonly debouncedSearch$ = this.searchSubject.pipe(
    debounceTime(300),
    distinctUntilChanged()
  );

  getAccesses$(): Observable<Access[]> {
    return combineLatest([
      this.accessesSubject,
      this.filterSubject,
      this.orderSubject,
      this.debouncedSearch$,
    ]).pipe(map(([accesses, filter, order, search]) => this.applyFiltersAndOrder(accesses, filter, order, search)));
  }

  getActiveFilter$(): Observable<AccessFilter> {
    return this.filterSubject.asObservable();
  }

  getOrder$(): Observable<AccessOrder> {
    return this.orderSubject.asObservable();
  }

  getAccessBySlug(slug: string): Access | undefined {
    return this.accessesSubject.value.find(
      (access) => access.route === `/acceso/${slug}`
    );
  }

  getAccessBySlug$(slug: string): Observable<Access | undefined> {
    return this.accessesSubject.pipe(
      map((accesses) =>
        accesses.find((access) => access.route === `/acceso/${slug}`)
      )
    );
  }

  toggleFavorite(id: number): void {
    const updated = this.accessesSubject.value.map((access) =>
      access.id === id
        ? { ...access, isFavorite: !access.isFavorite }
        : access
    );
    this.accessesSubject.next(updated);
  }

  setFilter(filter: AccessFilter): void {
    this.filterSubject.next(filter);
    this.previousFilter = filter;
    if (this.searchSubject.value.trim()) {
      this.searchSubject.next('');
    }
  }

  setOrder(order: AccessOrder): void {
    this.orderSubject.next(order);
  }

  setSearchTerm(term: string): void {
    const hadSearch = this.searchSubject.value.trim().length > 0;
    const hasSearch = term.trim().length > 0;

    if (hasSearch && !hadSearch) {
      this.previousFilter = this.filterSubject.value;
    }

    this.searchSubject.next(term);

    if (!hasSearch && hadSearch) {
      this.filterSubject.next(this.previousFilter);
    }
  }

  private applyFiltersAndOrder(
    accesses: Access[],
    filter: AccessFilter,
    order: AccessOrder,
    search: string
  ): Access[] {
    let result = [...accesses];

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      result = result.filter((access) =>
        access.title.toLowerCase().includes(query)
      );
    } else {
      result = this.applyCategoryFilter(result, filter);
    }

    return this.applyOrder(result, order);
  }

  private applyCategoryFilter(
    accesses: Access[],
    filter: AccessFilter
  ): Access[] {
    switch (filter) {
      case 'Academico':
        return accesses.filter((access) => access.category === 'Academico');
      case 'Servicios':
        return accesses.filter((access) => access.category === 'Servicios');
      case 'favorites':
        return accesses.filter((access) => access.isFavorite);
      default:
        return accesses;
    }
  }

  private applyOrder(accesses: Access[], order: AccessOrder): Access[] {
    const sorted = [...accesses];

    switch (order) {
      case 'favorites':
        return sorted.sort(
          (a, b) => Number(b.isFavorite) - Number(a.isFavorite)
        );
      case 'az':
        return sorted.sort((a, b) => a.title.localeCompare(b.title, 'es'));
      default:
        return sorted;
    }
  }
}
