import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { CarCardComponent } from './car-card/car-card.component';
import { ToastComponent } from './toast/toast.component';
import { StatusBadgeComponent } from './status-badge/status-badge.component';
import { ThreeBannerComponent } from './three-banner/three-banner.component';
import { TranslatePipe } from './pipes/translate.pipe';
import { SkeletonComponent } from './skeleton/skeleton.component';
import { PaginationComponent } from './pagination/pagination.component';

@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    CarCardComponent,
    ToastComponent,
    StatusBadgeComponent,
    ThreeBannerComponent,
    TranslatePipe,
    SkeletonComponent,
    PaginationComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    NavbarComponent,
    FooterComponent,
    CarCardComponent,
    ToastComponent,
    StatusBadgeComponent,
    ThreeBannerComponent,
    TranslatePipe,
    SkeletonComponent,
    PaginationComponent
  ]
})
export class SharedModule {}
