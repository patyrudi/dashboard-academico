import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  private hideTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  show(message: string): void {
    const existing = this.document.querySelector('.app-snackbar');
    if (existing) {
      existing.remove();
    }

    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }

    const snackbar = this.document.createElement('div');
    snackbar.className = 'app-snackbar app-snackbar--visible';
    snackbar.textContent = message;
    this.document.body.appendChild(snackbar);

    requestAnimationFrame(() => {
      snackbar.classList.add('app-snackbar--show');
    });

    this.hideTimeout = setTimeout(() => {
      snackbar.classList.remove('app-snackbar--show');
      snackbar.classList.add('app-snackbar--hide');
      setTimeout(() => snackbar.remove(), 300);
    }, 2500);
  }
}
