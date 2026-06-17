import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Access } from '../../models/access.model';
import { AccessService } from '../../services/access.service';

@Component({
  selector: 'app-access-card',
  standalone: false,
  templateUrl: './access-card.html',
  styleUrl: './access-card.scss',
})
export class AccessCard {
  private readonly accessService = inject(AccessService);
  private readonly router = inject(Router);

  @Input({ required: true }) access!: Access;

  starAnimating = false;

  onCardClick(): void {
    if (this.access.externalUrl) {
      window.open(this.access.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    this.router.navigateByUrl(this.access.route);
  }

  onToggleFavorite(event: Event): void {
    event.stopPropagation();
    this.starAnimating = true;
    this.accessService.toggleFavorite(this.access.id);
    setTimeout(() => {
      this.starAnimating = false;
    }, 200);
  }
}
