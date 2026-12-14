import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'cars',
    loadChildren: () => import('./features/cars/cars.module').then(m => m.CarsModule)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'account',
    loadComponent: () => import('./features/account/account.component').then(m => m.AccountComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'about',
    loadComponent: () => import('./features/info-pages/info-page.component').then(m => m.InfoPageComponent),
    data: { page: 'about' }
  },
  {
    path: 'services',
    loadComponent: () => import('./features/info-pages/info-page.component').then(m => m.InfoPageComponent),
    data: { page: 'services' }
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/info-pages/info-page.component').then(m => m.InfoPageComponent),
    data: { page: 'contact' }
  },
  {
    path: 'sell-car',
    loadComponent: () => import('./features/account/account-car-redirect.component').then(m => m.AccountCarRedirectComponent)
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
