import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CarListComponent } from './car-list/car-list.component';
import { CarDetailComponent } from './car-detail/car-detail.component';

const routes: Routes = [
  { path: '', component: CarListComponent, data: { initialSource: 'showroom' } },
  { path: 'showroom', component: CarListComponent, data: { initialSource: 'showroom' } },
  { path: 'user-cars', component: CarListComponent, data: { initialSource: 'user' } },
  { path: 'sell-car', loadComponent: () => import('../account/account-car-redirect.component').then(m => m.AccountCarRedirectComponent) },
  { path: ':type/:id', component: CarDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CarsRoutingModule {}
