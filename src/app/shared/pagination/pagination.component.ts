import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-pagination',
  template: `
    <nav class="pagination" aria-label="Pagination" *ngIf="alwaysVisible || page > 1 || hasNext">
      <button type="button" (click)="previous()" [disabled]="page <= 1">
        <i class="fas fa-chevron-right nav-arrow" aria-hidden="true"></i>
        <span>{{ translation.currentLang === 'en' ? 'Previous' : 'السابق' }}</span>
      </button>
      <span class="page-indicator" aria-live="polite">
        {{ translation.currentLang === 'en' ? 'Page' : 'الصفحة' }} <strong>{{ page }}</strong>
      </span>
      <button type="button" (click)="next()" [disabled]="!hasNext">
        <span>{{ translation.currentLang === 'en' ? 'Next' : 'التالي' }}</span>
        <i class="fas fa-chevron-left nav-arrow" aria-hidden="true"></i>
      </button>
    </nav>
  `,
  styleUrls: ['./pagination.component.css']
})
export class PaginationComponent {
  @Input() page = 1;
  @Input() hasNext = false;
  @Input() alwaysVisible = false;
  @Output() pageChange = new EventEmitter<number>();

  constructor(public translation: TranslationService) {}

  previous(): void {
    if (this.page > 1) this.pageChange.emit(this.page - 1);
  }

  next(): void {
    if (this.hasNext) this.pageChange.emit(this.page + 1);
  }
}
