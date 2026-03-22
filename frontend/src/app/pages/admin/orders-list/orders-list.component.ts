import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { OrdersService } from '../../../services/orders.service';
import { Order } from '../../../models/order';
import { AdminSidebarComponent } from '../../../components/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AdminSidebarComponent],
  template: `
    <div class="d-flex">
      <app-admin-sidebar></app-admin-sidebar>
      <div class="flex-grow-1 p-5 bg-light">
        <h1 class="fw-bold mb-5">Orders</h1>
        
        <div class="card border-0 shadow-sm">
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-hover m-0">
                <thead class="table-dark">
                  <tr>
                    <th class="ps-4">User</th>
                    <th>Total Price</th>
                    <th>Date Ordered</th>
                    <th>Status</th>
                    <th class="text-end pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let order of orders">
                    <td class="ps-4 fw-bold">{{order.user?.name || 'Guest'}}</td>
                    <td>{{order.totalPrice | currency:'INR'}}</td>
                    <td>{{order.dateOrdered | date:'short'}}</td>
                    <td>
                      <span class="badge" [class.bg-info]="order.status === 'Pending'" [class.bg-warning]="order.status === 'Processed'" [class.bg-primary]="order.status === 'Shipped'" [class.bg-success]="order.status === 'Delivered'" [class.bg-danger]="order.status === 'Cancelled'">
                        {{order.status}}
                      </span>
                    </td>
                    <td class="text-end pe-4">
                      <button class="btn btn-outline-primary btn-sm me-2" [routerLink]="['/admin/orders', order.id]">
                        <i class="fa fa-eye"></i>
                      </button>
                      <button class="btn btn-outline-danger btn-sm" (click)="deleteOrder(order.id!)">
                        <i class="fa fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .table th {
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 1px;
    }
    .table td {
      vertical-align: middle;
      padding: 1rem 0.5rem;
    }
  `]
})
export class OrdersListComponent implements OnInit {
  orders: Order[] = [];

  constructor(private ordersService: OrdersService) {}

  ngOnInit(): void {
    this._getOrders();
  }

  deleteOrder(orderId: string) {
    if(confirm('Are you sure you want to delete this order?')) {
      this.ordersService.deleteOrder(orderId).subscribe(() => {
        this._getOrders();
      });
    }
  }

  private _getOrders() {
    this.ordersService.getOrders().subscribe(orders => {
      this.orders = orders;
    });
  }
}
