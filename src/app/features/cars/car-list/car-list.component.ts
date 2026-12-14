import { Component, OnDestroy, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, debounceTime, distinctUntilChanged, map, Observable, Subject, Subscription } from 'rxjs';
import { CarService } from '../../../core/services/car.service';
import { CaruserService } from '../../../core/services/caruser.service';
import { Car } from '../../../core/models/car.model';
import { Caruser } from '../../../core/models/caruser.model';

type CarSource = 'showroom' | 'user';
type CarListItem =
  | { carData: Car; modelType: 'Car' }
  | { carData: Caruser; modelType: 'Caruser' };

@Component({
  selector: 'app-car-list',
  templateUrl: './car-list.component.html',
  styleUrls: ['./car-list.component.css']
})
export class CarListComponent implements OnInit, OnDestroy {
  allCars: CarListItem[] = [];
  filteredCars: CarListItem[] = [];
  loading = true;
  error = '';
  page = 1;
  limit = 8;
  hasNext = false;
  filtersOpen = false;
  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;
  private routeSubscription?: Subscription;
  private loadSubscription?: Subscription;
  routeCategory: CarSource = 'showroom';
  private readonly pagesByCategory: Record<CarSource, number> = { showroom: 1, user: 1 };

  // Filter States
  searchQuery = '';
  selectedCategory: CarSource = 'showroom';
  selectedOperationType = ''; // '' | 'Sale' | 'Rent'
  minPrice: number | null = null;
  maxPrice: number | null = null;
  sortBy = 'newest';

  constructor(
    private carService: CarService,
    private caruserService: CaruserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(() => this.applyFilters());

    this.routeSubscription = combineLatest([this.route.data, this.route.queryParams]).subscribe(([data, params]) => {
      this.routeCategory = data['initialSource'] === 'user' ? 'user' : 'showroom';
      const querySource = params['source'];
      this.selectedCategory = querySource === 'user' || querySource === 'showroom'
        ? querySource
        : this.routeCategory;
      this.searchQuery = params['search'] || params['brand'] || '';
      this.selectedOperationType = params['type'] || '';
      this.page = Number(params['page']) > 0 ? Number(params['page']) : 1;
      this.pagesByCategory[this.selectedCategory] = this.page;
      this.loadAllCars();
    });
  }

  ngOnDestroy(): void {
    this.searchSubscription?.unsubscribe();
    this.routeSubscription?.unsubscribe();
    this.loadSubscription?.unsubscribe();
    this.searchSubject.complete();
  }

  onSearchInputChange(): void {
    this.searchSubject.next(this.searchQuery);
  }

  loadAllCars(): void {
    this.loading = true;
    this.error = '';
    this.allCars = [];
    const params = {
      page: this.page,
      limit: this.limit + 1,
      q: this.searchQuery.trim() || undefined,
      type: this.selectedOperationType || undefined,
      sort: this.sortBy === 'price-low' || this.sortBy === 'price-high' ? 'price' : 'createdAt',
      direction: this.sortBy === 'price-low' ? 'asc' : this.sortBy === 'price-high' ? 'desc' : 'desc'
    };

    this.loadSubscription?.unsubscribe();
    const cars$: Observable<CarListItem[]> = this.selectedCategory === 'user'
      ? this.caruserService.getAllForSale(params).pipe(
        map(cars => cars.map((carData): CarListItem => ({ carData, modelType: 'Caruser' })))
      )
      : this.carService.getAllCars(params).pipe(
        map(response => (response.cars || []).map((carData): CarListItem => ({ carData, modelType: 'Car' })))
      );

    this.loadSubscription = cars$.subscribe({
      next: cars => {
        this.allCars = cars.slice(0, this.limit);
        this.hasNext = cars.length > this.limit;
        this.filterLoadedCars();
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.error = error?.error?.message || 'تعذر تحميل السيارات حالياً. تحقق من اتصالك وحاول مرة أخرى.';
        this.hasNext = false;
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.page = 1;
    this.pagesByCategory.showroom = 1;
    this.pagesByCategory.user = 1;
    this.loadAllCars();
  }

  selectCategory(category: CarSource): void {
    if (category === this.selectedCategory) return;

    const page = this.pagesByCategory[category] || 1;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        source: category,
        page,
        search: this.searchQuery.trim() || null,
        type: this.selectedOperationType || null
      },
      queryParamsHandling: 'merge'
    });
  }

  private filterLoadedCars(): void {
    let result = [...this.allCars];

    // Source Filter
    if (this.selectedCategory === 'showroom') {
      result = result.filter(item => item.modelType === 'Car');
    } else if (this.selectedCategory === 'user') {
      result = result.filter(item => item.modelType === 'Caruser');
    }

    // Operation Type
    if (this.selectedOperationType) {
      result = result.filter(item => {
        const operationType = 'operationType' in item.carData ? item.carData.operationType : '';
        const type = operationType || item.carData.type || '';
        return type.toLowerCase().includes(this.selectedOperationType.toLowerCase());
      });
    }

    // Search Query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(item => 
        (item.carData.name || '').toLowerCase().includes(q) ||
        (item.carData.description || '').toLowerCase().includes(q) ||
        (item.carData.fuelType || '').toLowerCase().includes(q) ||
        (item.carData.transmission || '').toLowerCase().includes(q)
      );
    }

    // Price Range
    if (this.minPrice !== null && !isNaN(this.minPrice)) {
      result = result.filter(item => (item.carData.price || 0) >= (this.minPrice as number));
    }
    if (this.maxPrice !== null && !isNaN(this.maxPrice)) {
      result = result.filter(item => (item.carData.price || 0) <= (this.maxPrice as number));
    }

    // Sorting
    if (this.sortBy === 'price-low') {
      result.sort((a, b) => a.carData.price - b.carData.price);
    } else if (this.sortBy === 'price-high') {
      result.sort((a, b) => b.carData.price - a.carData.price);
    } else {
      // newest
      result.sort((a, b) => new Date(b.carData.createdAt || 0).getTime() - new Date(a.carData.createdAt || 0).getTime());
    }

    this.filteredCars = result;
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedOperationType = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.sortBy = 'newest';
    this.page = 1;
    this.pagesByCategory.showroom = 1;
    this.pagesByCategory.user = 1;
    this.loadAllCars();
  }

  changePage(page: number): void {
    if (page < 1) return;
    this.page = page;
    this.pagesByCategory[this.selectedCategory] = page;
    this.loadAllCars();
    window.requestAnimationFrame(() => {
      document.querySelector('.results-toolbar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  trackCar(index: number, item: CarListItem): string {
    return `${item.modelType}-${item.carData._id || index}`;
  }
}
