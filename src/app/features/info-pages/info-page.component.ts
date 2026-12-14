import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

type InfoPageKey = 'about' | 'services' | 'contact';

@Component({
  selector: 'app-info-page',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './info-page.component.html',
  styleUrls: ['./info-page.component.css']
})
export class InfoPageComponent {
  readonly page: InfoPageKey;
  readonly aboutValues = [1, 2, 3];
  readonly serviceSteps = [1, 2, 3];
  readonly contactQuestions = [1, 2, 3, 4];
  readonly serviceCards = [
    { key: 'browse', icon: 'fa-search' },
    { key: 'showroom', icon: 'fa-store' },
    { key: 'owner', icon: 'fa-user' },
    { key: 'list', icon: 'fa-car-side' },
    { key: 'trade', icon: 'fa-exchange-alt' }
  ];

  constructor(route: ActivatedRoute) {
    const page = route.snapshot.data['page'];
    this.page = page === 'services' || page === 'contact' ? page : 'about';
  }
}
