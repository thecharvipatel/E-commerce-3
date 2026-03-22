import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { OrdersService } from '../../../services/orders.service';
import { Order } from '../../../models/order';
import { AdminSidebarComponent } from '../../../components/admin-sidebar/admin-sidebar.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orders-detail',
  standalone: true,
  imports: [CommonModule, AdminSidebarComponent, FormsModule],
  template: `
    <div class="d-flex">
      <app-admin-sidebar></app-admin-sidebar>
      <div class="flex-grow-1 p-5 bg-light">
        <h1 class="fw-bold mb-5">Order Details</h1>
        
        <div class="row" *ngIf="order">
          <div class="col-md-8">
            <div class="card border-0 shadow-sm p-4 mb-4">
               <h4 class="fw-bold mb-4">Order Items</h4>
               <div class="table-responsive">
                 <table class="table">
                   <thead>
                     <tr>
                       <th>Product</th>
                       <th>Price</th>
                       <th>Quantity</th>
                       <th>Total</th>
                     </tr>
                   </thead>
                   <tbody>
                     <tr *ngFor="let item of order.orderItems">
                       <td>{{item.product?.name}}</td>
                       <td>{{item.product?.price | currency:'INR'}}</td>
                       <td>{{item.quantity}}</td>
                       <td>{{(item.product?.price || 0) * (item.quantity || 0) | currency:'INR'}}</td>
                     </tr>
                   </tbody>
                 </table>
               </div>
            </div>

            <div class="card border-0 shadow-sm p-4">
              <h4 class="fw-bold mb-4">Shipping Information</h4>
              <p><strong>User:</strong> {{order.user?.name}}</p>
              <p><strong>Address:</strong> {{order.shippingAddress1}}, {{order.city}}, {{order.zip}}, {{order.country}}</p>
              <p><strong>Phone:</strong> {{order.phone}}</p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4">
              <h4 class="fw-bold mb-4">Order Status</h4>
              <select class="form-select mb-4" [(ngModel)]="selectedStatus">
                <option value="Pending">Pending</option>
                <option value="Processed">Processed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <button class="btn btn-primary w-100" (click)="onUpdateStatus()">Update Status</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class OrdersDetailComponent implements OnInit {
  order?: Order;
  selectedStatus?: string;

  constructor(
    private ordersService: OrdersService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this._getOrder();
  }

  private _getOrder() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.ordersService.getOrder(params['id']).subscribe(order => {
          this.order = order;
          this.selectedStatus = order.status;
        });
      }
    });
  }

  onUpdateStatus() {
    if (this.order && this.order.id) {
      this.ordersService.updateOrder({ status: this.selectedStatus }, this.order.id).subscribe(() => {
        alert('Order status updated!');
      });
    }
  }
}
