import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../../services/products.service';
import { OrdersService } from '../../../services/orders.service';
import { AdminSidebarComponent } from '../../../components/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AdminSidebarComponent],
  template: `
    <div class="d-flex">
      <app-admin-sidebar></app-admin-sidebar>
      <div class="flex-grow-1 p-5 bg-light">
        <h1 class="fw-bold mb-5">Dashboard Overview</h1>
        
        <div class="row g-4">
          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4 text-center">
              <i class="fa fa-shopping-bag fs-1 text-primary mb-3"></i>
              <h3>{{productsCount}}</h3>
              <p class="text-muted text-uppercase small fw-bold">Total Products</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4 text-center">
              <i class="fa fa-shopping-cart fs-1 text-success mb-3"></i>
              <h3>{{ordersCount}}</h3>
              <p class="text-muted text-uppercase small fw-bold">Total Orders</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4 text-center">
              <i class="fa fa-money fs-1 text-warning mb-3"></i>
              <h3>{{totalSales | currency:'INR'}}</h3>
              <p class="text-muted text-uppercase small fw-bold">Total Sales</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border-radius: 15px;
      transition: transform 0.3s;
    }
    .card:hover {
      transform: translateY(-5px);
    }
  `]
})
export class DashboardComponent implements OnInit {
  productsCount = 0;
  ordersCount = 0;
  totalSales = 0;

  constructor(
    private productsService: ProductsService,
    private ordersService: OrdersService
  ) {}

  ngOnInit(): void {
    this.productsService.getProductsCount().subscribe(count => this.productsCount = count);
    this.ordersService.getOrdersCount().subscribe(count => this.ordersCount = count);
    this.ordersService.getTotalSales().subscribe(sales => this.totalSales = sales);
  }
}
