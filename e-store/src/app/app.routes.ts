// src/app/app.routes.ts

import { Routes } from '@angular/router';

// Layouts
import { HomeLayoutComponent } from './layouts/home-layout/home-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';

// Standalone Pages
import { HomeComponent } from './pages/home/home.component';
import { AdminComponentPage } from './pages/admin/admin.component';
import { UserComponentPage } from './pages/user/user.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/products/products.component').then(
            (m) => m.ProductsComponent
          ),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./pages/cart/cart.component').then((m) => m.CartComponent),
      },
      {
        path: 'category',
        loadComponent: () =>
          import('./pages/category/category.component').then(
            (m) => m.CategoryComponent
          ),
      },
      {
        path: 'brand',
        loadComponent: () =>
          import('./pages/brand/brand.component').then((m) => m.BrandComponent),
      },
      {
        path: 'checkout',
        loadComponent: () =>
          import('./pages/checkout/checkout.component').then(
            (m) => m.CheckoutComponent
          ),
      },
    ],
  },

  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'sign-in',
        loadComponent: () =>
          import('./pages/auth/sign-in/sign-in.component').then(
            (m) => m.SignInComponent
          ),
      },
      {
        path: 'sign-up',
        loadComponent: () =>
          import('./pages/auth/sign-up/sign-up.component').then(
            (m) => m.SignUpComponent
          ),
      },
      { path: '', redirectTo: 'sign-in', pathMatch: 'full' },
    ],
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: AdminComponentPage },
      {
        path: 'brands',
        loadComponent: () =>
          import('./pages/admin/brands/brands.component').then(
            (m) => m.BrandsComponentPage
          ),
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./pages/admin/categories/categories.component').then(
            (m) => m.CategoriesComponentPage
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/admin/products/products.component').then(
            (m) => m.ProductsComponentPage
          ),
      },
      {
        path: 'subcategories',
        loadComponent: () =>
          import('./pages/admin/subcategories/subcategories.component').then(
            (m) => m.SubcategoriesComponentPage
          ),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./pages/admin/orders/orders.component').then(
            (m) => m.OrdersComponentPage
          ),
      },
      {
        path: 'coupons',
        loadComponent: () =>
          import('./pages/admin/coupons/coupons.component').then(
            (m) => m.CouponsComponentPage
          ),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/admin/users/users.component').then(
            (m) => m.UsersComponentPage
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/admin/settings/settings.component').then(
            (m) => m.SettingsComponentPage
          ),
      },
    ],
  },

  {
    path: 'user',
    component: UserLayoutComponent,
    children: [
      { path: '', component: UserComponentPage },
      {
        path: 'address',
        loadComponent: () =>
          import('./pages/user/address/address.component').then(
            (m) => m.AddressComponentPage
          ),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./pages/user/orders/orders.component').then(
            (m) => m.OrdersComponentPage
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/user/products/products.component').then(
            (m) => m.ProductsComponentPage
          ),
      },
      {
        path: 'my-account',
        loadComponent: () =>
          import('./pages/user/my-account/my-account.component').then(
            (m) => m.MyAccountComponentPage
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/user/settings/settings.component').then(
            (m) => m.SettingsComponentPage
          ),
      },
    ],
  },

  { path: '**', redirectTo: '', pathMatch: 'full' }, // Wildcard fallback
];
