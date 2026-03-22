import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="cart-page py-5">
      <div class="container">
        <h1 class="fw-bold mb-5 text-center">Your Shopping Cart</h1>
        
        <div class="row" *ngIf="cartItems.length > 0; else emptyCart">
          <div class="col-md-8">
            <div class="card border-0 shadow-sm mb-4" *ngFor="let item of cartItems">
              <div class="card-body">
                <div class="row align-items-center">
                  <div class="col-md-2">
                    <img [src]="item.product.image" class="img-fluid rounded" [alt]="item.product.name">
                  </div>
                  <div class="col-md-4">
                    <h5 class="fw-bold mb-1 text-truncate">{{item.product.name}}</h5>
                    <p class="text-muted mb-0 small">{{item.product.category?.name}}</p>
                  </div>
                  <div class="col-md-2 text-center">
                    <div class="price fw-bold">{{item.product.price | currency:'INR'}}</div>
                  </div>
                  <div class="col-md-2">
                    <div class="d-flex align-items-center">
                       <span class="me-2">Qty:</span>
                       <span class="badge bg-light text-dark border p-2">{{item.quantity}}</span>
                    </div>
                  </div>
                  <div class="col-md-2 text-end">
                    <button class="btn btn-outline-danger btn-sm" (click)="removeItem(item.product.id!)">
                      <i class="fa fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4 sticky-top" style="top: 100px;">
              <h4 class="fw-bold mb-4">Order Summary</h4>
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal ({{cartItems.length}} items)</span>
                <span>{{totalPrice | currency:'INR'}}</span>
              </div>
              <div class="d-flex justify-content-between mb-4">
                <span>Shipping</span>
                <span class="text-success">FREE</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between mb-4 h4 fw-bold">
                <span>Total</span>
                <span>{{totalPrice | currency:'INR'}}</span>
              </div>
              <div class="d-grid">
                <button class="btn btn-dark btn-lg premium-btn" routerLink="/checkout">Proceed to Checkout</button>
              </div>
            </div>
          </div>
        </div>

        <ng-template #emptyCart>
          <div class="text-center py-5">
            <i class="fa fa-shopping-basket fs-1 mb-3 text-muted"></i>
            <h3>Your cart is empty</h3>
            <p class="text-muted">Looks like you haven't added anything to your cart yet.</p>
            <a routerLink="/products" class="btn btn-warning px-5 mt-3">Start Shopping</a>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .cart-page {
      background-color: #f8f9fa;
      min-height: 80vh;
    }
    .price {
      font-size: 1.1rem;
    }
    .premium-btn {
      background: linear-gradient(135deg, #333 0%, #000 100%);
      border: none;
    }
    .premium-btn:hover {
      background: #ffef3c !important;
      color: #000 !important;
    }
  `]
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: { product: Product, quantity: number }[] = [];
  totalPrice = 0;
  subs?: Subscription;

  constructor(
    private cartService: CartService,
    private productsService: ProductsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this._getCartDetails();
  }

  ngOnDestroy(): void {
    this.subs?.unsubscribe();
  }

  private _getCartDetails() {
    this.subs = this.cartService.cart$.subscribe(cart => {
      this.cartItems = [];
      this.totalPrice = 0;
      cart.items.forEach(cartItem => {
        this.productsService.getProduct(cartItem.productId).subscribe(product => {
          this.cartItems.push({
            product: product,
            quantity: cartItem.quantity
          });
          this.totalPrice += (product.price || 0) * cartItem.quantity;
        });
      });
    });
  }

  removeItem(productId: string) {
    this.cartService.deleteCartItem(productId);
  }
}
