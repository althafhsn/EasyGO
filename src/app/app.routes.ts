import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  // the empty path is not a page - send it to /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // loaded with the app, because it is the first thing everyone sees
  { path: 'home', component: Home },

  // everything below is lazy: its code arrives only when someone goes there
  {
    path: 'products',
    loadComponent: () => import('./pages/products/products').then((m) => m.Products),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./components/product-list/product-list').then((m) => m.ProductList),
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./pages/product-details/product-details').then((m) => m.ProductDetails),
      },
    ],
  },

  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart),
    canActivate: [authGuard],
  },

  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },

  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
    canActivate: [authGuard],
  },

  { path: 'login', loadComponent: () => import('./pages/login/login').then((m) => m.Login) },

  { path: 'about', loadComponent: () => import('./pages/about/about').then((m) => m.About) },

  // must stay last - it matches anything the routes above did not
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];
