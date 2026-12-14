import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarService } from '../../core/services/car.service';
import { CaruserService } from '../../core/services/caruser.service';
import { TranslationService } from '../../core/services/translation.service';
import { Car } from '../../core/models/car.model';
import { Caruser } from '../../core/models/caruser.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  showroomCars: Car[] = [];
  userCars: Caruser[] = [];
  loading = true;
  error = '';

  searchQuery = '';
  selectedOperationType = '';
  selectedBrand = '';

  carBrands = ['BMW', 'Mercedes-Benz', 'Audi', 'Porsche', 'Tesla', 'Range Rover', 'Ferrari', 'Lamborghini'];

  constructor(
    private carService: CarService,
    private caruserService: CaruserService,
    private router: Router,
    public translation: TranslationService
  ) {}

  ngOnInit(): void {
    this.fetchFeaturedCars();
  }

  fetchFeaturedCars(): void {
    this.loading = true;
    this.error = '';
    this.carService.getAllCars({ limit: 6 }).subscribe({
      next: (res) => {
        if (res.success && res.cars) {
          this.showroomCars = res.cars.slice(0, 6);
        }
        this.fetchUserCars();
      },
      error: () => {
        this.error = 'تعذر تحميل السيارات المميزة';
        this.fetchUserCars();
      }
    });
  }

  fetchUserCars(): void {
    this.caruserService.getAllForSale({ limit: 6 }).subscribe({
      next: (cars) => {
        this.userCars = cars.slice(0, 6);
        this.error = '';
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    this.router.navigate(['/cars'], {
      queryParams: {
        search: this.searchQuery || this.selectedBrand || null,
        type: this.selectedOperationType || null,
        brand: this.selectedBrand || null
      }
    });
  }

  searchBrand(brand: string): void {
    this.router.navigate(['/cars'], { queryParams: { search: brand, brand } });
  }

  trackShowroom(index: number, car: Car): string {
    return car._id || `${index}`;
  }

  trackUser(index: number, car: Caruser): string {
    return car._id || `${index}`;
  }
}
