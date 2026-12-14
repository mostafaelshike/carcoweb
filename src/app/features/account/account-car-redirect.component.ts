import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account-car-redirect',
  standalone: true,
  template: ''
})
export class AccountCarRedirectComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.router.navigate(['/account'], {
      queryParams: { addCar: '1' },
      replaceUrl: true
    });
  }
}
