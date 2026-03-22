import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductListComponent } from './pages/product-list/product-list.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { DashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { CategoriesListComponent } from './pages/admin/categories-list/categories-list.component';
import { CategoriesFormComponent } from './pages/admin/categories-form/categories-form.component';
import { ProductsListComponent } from './pages/admin/products-list/products-list.component';
import { ProductsFormComponent } from './pages/admin/products-form/products-form.component';
import { OrdersListComponent } from './pages/admin/orders-list/orders-list.component';
import { OrdersDetailComponent } from './pages/admin/orders-detail/orders-detail.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'products', component: ProductListComponent },
    { path: 'category/:categoryid', component: ProductListComponent },
    { path: 'products/:productid', component: ProductDetailComponent },
    { path: 'cart', component: CartComponent },
    { path: 'checkout', component: CheckoutComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { 
        path: 'admin', 
        canActivate: [authGuard],
        children: [
            { path: '', component: DashboardComponent },
            { path: 'categories', component: CategoriesListComponent },
            { path: 'categories/form', component: CategoriesFormComponent },
            { path: 'categories/form/:id', component: CategoriesFormComponent },
            { path: 'products', component: ProductsListComponent },
            { path: 'products/form', component: ProductsFormComponent },
            { path: 'products/form/:id', component: ProductsFormComponent },
            { path: 'orders', component: OrdersListComponent },
            { path: 'orders/:id', component: OrdersDetailComponent },
        ]
    },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
