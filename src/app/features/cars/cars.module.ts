import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { CarsRoutingModule } from './cars-routing.module';
import { CarListComponent } from './car-list/car-list.component';

@NgModule({
  declarations: [CarListComponent],
  imports: [
    CommonModule,
    SharedModule,
    CarsRoutingModule
  ]
})
export class CarsModule {}
