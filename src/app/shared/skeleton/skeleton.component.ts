import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  template: `
    <div class="skeleton-grid" [class.detail-layout]="type === 'detail'" [attr.aria-label]="label" [attr.aria-busy]="true">
      <ng-container *ngIf="type === 'detail'; else cards">
        <div class="skeleton-detail">
          <div class="skeleton-image detail-image"></div>
          <div class="skeleton-lines">
            <span class="skeleton-line short"></span>
            <span class="skeleton-line title"></span>
            <span class="skeleton-line price"></span>
            <div class="skeleton-specs">
              <span class="skeleton-box"></span>
              <span class="skeleton-box"></span>
              <span class="skeleton-box"></span>
              <span class="skeleton-box"></span>
            </div>
            <span class="skeleton-line button"></span>
          </div>
        </div>
      </ng-container>
      <ng-template #cards>
        <div
          *ngFor="let item of items"
          class="skeleton-card"
          [class.table-row]="type === 'table'"
          [class.stat-card]="type === 'stat'"
        >
          <div *ngIf="type !== 'table' && type !== 'stat'" class="skeleton-image"></div>
          <div class="skeleton-lines">
            <span class="skeleton-line short"></span>
            <span class="skeleton-line title"></span>
            <span class="skeleton-line"></span>
            <div class="skeleton-footer" *ngIf="type === 'card'">
              <span class="skeleton-line price"></span>
              <span class="skeleton-pill"></span>
            </div>
          </div>
        </div>
      </ng-template>
    </div>
  `,
  styleUrls: ['./skeleton.component.css']
})
export class SkeletonComponent {
  @Input() count = 6;
  @Input() type: 'card' | 'table' | 'stat' | 'detail' = 'card';
  @Input() label = 'جارٍ تحميل المحتوى';

  get items(): number[] {
    return Array.from({ length: Math.max(1, this.count) }, (_, index) => index);
  }
}
