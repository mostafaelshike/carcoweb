import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  template: `
    <span class="status-badge" [ngClass]="badgeClass">
      <span class="status-dot"></span>
      {{ statusLabel }}
    </span>
  `,
  styles: [`
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 12px;
      border-radius: 9999px;
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.01em;
    }
    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }
    .badge-approved, .badge-active, .badge-completed {
      background: #ECFDF5;
      color: #15803D;
      border: 1px solid #BBF7D0;
    }
    .badge-approved .status-dot, .badge-active .status-dot, .badge-completed .status-dot {
      background: #16A34A;
    }
    .badge-pending {
      background: #FFFBEB;
      color: #B45309;
      border: 1px solid #FDE68A;
    }
    .badge-pending .status-dot {
      background: #D97706;
    }
    .badge-rejected, .badge-cancelled, .badge-blocked {
      background: #FEF2F2;
      color: #B91C1C;
      border: 1px solid #FECACA;
    }
    .badge-rejected .status-dot, .badge-cancelled .status-dot, .badge-blocked .status-dot {
      background: #DC2626;
    }
  `]
})
export class StatusBadgeComponent {
  @Input() status: string = 'pending';

  get badgeClass(): string {
    const s = (this.status || '').toLowerCase();
    if (['approved', 'active', 'completed', 'موافق عليه'].includes(s)) return 'badge-approved';
    if (['pending', 'قيد الانتظار', 'معلق'].includes(s)) return 'badge-pending';
    if (['rejected', 'cancelled', 'blocked', 'مرفوض', 'محظور'].includes(s)) return 'badge-rejected';
    return 'badge-pending';
  }

  get statusLabel(): string {
    const s = (this.status || '').toLowerCase();
    switch (s) {
      case 'approved': return 'تمت الموافقة';
      case 'pending': return 'قيد المراجعة';
      case 'rejected': return 'مرفوض';
      case 'completed': return 'مكتمل';
      case 'cancelled': return 'ملغى';
      case 'blocked': return 'محظور';
      case 'active': return 'نشط';
      default: return this.status || 'قيد المراجعة';
    }
  }
}
