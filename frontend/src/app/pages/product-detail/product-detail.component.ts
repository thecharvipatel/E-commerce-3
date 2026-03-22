import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { CartService, CartItem } from '../../services/cart.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="product-detail-page py-5" *ngIf="product">
      <div class="container">
        <div class="row">
          <div class="col-md-6">
            <div class="main-image-container p-4">
              <img [src]="product.image" class="img-fluid" [alt]="product.name">
            </div>
          </div>
          <div class="col-md-6">
            <h1 class="fw-bold mb-3">{{product.name}}</h1>
            <p class="text-muted mb-4">{{product.brand}} | {{product.category?.name}}</p>
            <p class="price mb-4 h3 fw-bold">{{product.price | currency:'INR'}}</p>
            
            <div class="mb-4">
              <label class="form-label fw-bold">Quantity</label>
              <input type="number" class="form-control w-25" [(ngModel)]="quantity" min="1" [max]="product.countInStock || 0">
            </div>

            <button class="btn btn-dark btn-lg px-5 premium-btn mb-4" (click)="addToCart()" [disabled]="!product || (product.countInStock || 0) === 0">
              {{(product.countInStock || 0) > 0 ? 'Add to Cart' : 'Out of Stock'}}
            </button>

            <div class="description">
              <h5 class="fw-bold">Description</h5>
              <p>{{product.description}}</p>
              <div *ngIf="product.richDescription" [innerHTML]="product.richDescription"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .main-image-container {
      background: white;
      border-radius: 15px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.05);
      text-align: center;
    }
    .main-image-container img {
      max-height: 500px;
      object-fit: contain;
    }
    .price {
      font-size: 2rem;
      font-weight: 800;
      color: #333;
    }
    .premium-btn {
      background: linear-gradient(135deg, #333 0%, #000 100%);
      border: none;
    }
    .premium-btn:hover {
      background-color: #ffef3c !important;
      color: #000 !important;
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  quantity: number = 1;

  constructor(
    private productsService: ProductsService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['productid']) {
        this.productsService.getProduct(params['productid']).subscribe(product => {
          this.product = product;
        });
      }
    });
  }

  addToCart() {
    if (this.product && this.product.id) {
      const cartItem: CartItem = {
        productId: this.product.id,
        quantity: this.quantity
      };
      this.cartService.setCartItem(cartItem);
    }
  }
}
