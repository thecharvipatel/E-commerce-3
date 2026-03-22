import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../../services/products.service';
import { Product } from '../../../models/product';
import { AdminSidebarComponent } from '../../../components/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AdminSidebarComponent],
  template: `
    <div class="d-flex">
      <app-admin-sidebar></app-admin-sidebar>
      <div class="flex-grow-1 p-5 bg-light">
        <div class="d-flex justify-content-between align-items-center mb-5">
           <h1 class="fw-bold m-0">Products</h1>
           <a routerLink="/admin/products/form" class="btn btn-primary">
             <i class="fa fa-plus me-2"></i> New Product
           </a>
        </div>
        
        <div class="card border-0 shadow-sm">
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-hover m-0">
                <thead class="table-dark">
                  <tr>
                    <th class="ps-4">Name</th>
                    <th>Image</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Category</th>
                    <th class="text-end pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let product of products">
                    <td class="ps-4 fw-bold">{{product.name}}</td>
                    <td><img [src]="product.image" width="50" class="rounded"></td>
                    <td>{{product.price | currency:'INR'}}</td>
                    <td>
                       <span class="badge" [class.bg-success]="product.countInStock! > 10" [class.bg-warning]="product.countInStock! <= 10 && product.countInStock! > 0" [class.bg-danger]="product.countInStock === 0">
                         {{product.countInStock}}
                       </span>
                    </td>
                    <td>{{product.category?.name}}</td>
                    <td class="text-end pe-4">
                      <button class="btn btn-outline-primary btn-sm me-2" [routerLink]="['/admin/products/form', product.id]">
                        <i class="fa fa-pencil"></i>
                      </button>
                      <button class="btn btn-outline-danger btn-sm" (click)="deleteProduct(product.id!)">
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
export class ProductsListComponent implements OnInit {
  products: Product[] = [];

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this._getProducts();
  }

  deleteProduct(productId: string) {
    if(confirm('Are you sure you want to delete this product?')) {
      this.productsService.deleteProduct(productId).subscribe(() => {
        this._getProducts();
      });
    }
  }

  private _getProducts() {
    this.productsService.getProducts().subscribe(prods => {
      this.products = prods;
    });
  }
}
