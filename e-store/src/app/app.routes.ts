// src/app/app.routes.ts

import { Routes } from '@angular/router';

// Layouts
import { HomeLayoutComponent } from './layouts/home-layout/home-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';

// Standalone Pages
import { HomeComponent } from './pages/home/home.component';
import { AuthComponent } from './pages/auth/auth.component';
import { AdminComponent } from './pages/admin/admin.component';
import { UserComponent } from './pages/user/user.component';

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
      { path: '', component: AdminComponent },
      {
        path: 'add-brand',
        loadComponent: () =>
          import('./components/admin/add-brand/add-brand.component').then(
            (m) => m.AddBrandComponent
          ),
      },
      {
        path: 'add-category',
        loadComponent: () =>
          import('./components/admin/add-category/add-category.component').then(
            (m) => m.AddCategoryComponent
          ),
      },
      {
        path: 'add-products',
        loadComponent: () =>
          import('./components/admin/add-products/add-products.component').then(
            (m) => m.AddProductsComponent
          ),
      },
      {
        path: 'add-subcategory',
        loadComponent: () =>
          import(
            './components/admin/add-subcategory/add-subcategory.component'
          ).then((m) => m.AddSubcategoryComponent),
      },
      {
        path: 'all-orders',
        loadComponent: () =>
          import('./components/admin/all-orders/all-orders.component').then(
            (m) => m.AllOrdersComponent
          ),
      },
      {
        path: 'all-products',
        loadComponent: () =>
          import('./components/admin/all-products/all-products.component').then(
            (m) => m.AllProductsComponent
          ),
      },
      {
        path: 'all-order-details',
        loadComponent: () =>
          import(
            './components/admin/all-order-details/all-order-details.component'
          ).then((m) => m.AllOrderDetailsComponent),
      },
    ],
  },

  {
    path: 'user',
    component: UserLayoutComponent,
    children: [
      { path: '', component: UserComponent },
      {
        path: 'add-address',
        loadComponent: () =>
          import('./components/user/add-address/add-address.component').then(
            (m) => m.AddAddressComponent
          ),
      },
      {
        path: 'all-address',
        loadComponent: () =>
          import('./components/user/all-address/all-address.component').then(
            (m) => m.AllAddressComponent
          ),
      },
      {
        path: 'all-orders',
        loadComponent: () =>
          import('./components/user/all-orders/all-orders.component').then(
            (m) => m.AllOrdersComponent
          ),
      },
      {
        path: 'edit-address',
        loadComponent: () =>
          import('./components/user/edit-address/edit-address.component').then(
            (m) => m.EditAddressComponent
          ),
      },
      {
        path: 'favorite-products',
        loadComponent: () =>
          import(
            './components/user/favorite-products/favorite-products.component'
          ).then((m) => m.FavoriteProductsComponent),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./components/user/user-profile/user-profile.component').then(
            (m) => m.UserProfileComponent
          ),
      },
    ],
  },

  { path: '**', redirectTo: '', pathMatch: 'full' }, // Wildcard fallback
];
