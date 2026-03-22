import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="card h-100 product-card" *ngIf="product">
      <div class="image-container" [routerLink]="['/products', product.id]">
        <img [src]="product.image" class="card-img-top" [alt]="product.name">
        <div class="overlay">
          <button class="btn btn-warning btn-sm">View Details</button>
        </div>
      </div>
      <div class="card-body">
        <h5 class="card-title text-truncate">{{product.name}}</h5>
        <div class="d-flex justify-content-between align-items-center mb-3" *ngIf="product">
          <p class="card-text price mb-0">{{product.price | currency:'INR'}}</p>
          <span class="badge" [class.bg-success]="(product.countInStock || 0) > 0" [class.bg-danger]="(product.countInStock || 0) === 0">
            {{(product.countInStock || 0) > 0 ? 'In Stock' : 'Out of Stock'}}
          </span>
        </div>
        <div class="d-grid" *ngIf="product">
          <button class="btn btn-dark premium-btn" (click)="addToCart()" [disabled]="(product.countInStock || 0) === 0">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      border: none;
      transition: transform 0.3s, box-shadow 0.3s;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    }
    .image-container {
      position: relative;
      height: 200px;
      overflow: hidden;
      cursor: pointer;
      background: #f8f9fa;
    }
    .image-container img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 10px;
    }
    .overlay {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.3);
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .image-container:hover .overlay {
      opacity: 1;
    }
    .price {
      font-weight: 700;
      font-size: 1.1rem;
      color: #333;
    }
    .premium-btn {
      background: linear-gradient(135deg, #333 0%, #000 100%);
      border: none;
      font-weight: 600;
    }
    .premium-btn:hover {
      background: #ffef3c !important;
      color: #000 !important;
    }
  `]
})
export class ProductItemComponent {
  @Input() product?: Product;

  constructor(private cartService: CartService) {}

  addToCart() {
    if (this.product && this.product.id) {
      const cartItem: CartItem = {
        productId: this.product.id,
        quantity: 1
      };
      this.cartService.setCartItem(cartItem);
    }
  }
}
