import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs';

import { AccessService } from '../../services/access.service';

@Component({
  selector: 'app-access-detail',
  standalone: false,
  templateUrl: './access-detail.component.html',
  styleUrl: './access-detail.component.scss',
})
export class AccessDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly accessService = inject(AccessService);

  readonly access$ = this.route.paramMap.pipe(
    map((params) => params.get('slug') ?? ''),
    switchMap((slug) => this.accessService.getAccessBySlug$(slug))
  );
}
