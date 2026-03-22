import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrdersService } from '../../services/orders.service';
import { ProductsService } from '../../services/products.service';
import { Order, OrderItem } from '../../models/order';
import { IPayPalConfig, ICreateOrderRequest, NgxPayPalModule } from 'ngx-paypal';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, FormsModule, NgxPayPalModule],
  template: `
    <div class="checkout-page py-5">
      <div class="container">
        <h1 class="fw-bold mb-5">Checkout</h1>
        
        <div class="row">
          <div class="col-md-8">
            <div class="card border-0 shadow-sm p-4 mb-4">
              <h4 class="fw-bold mb-4">Shipping Information</h4>
              <form [formGroup]="checkoutForm">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Full Name</label>
                    <input type="text" class="form-control" formControlName="name">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" formControlName="email">
                  </div>
                  <div class="col-12 mb-3">
                    <label class="form-label">Address</label>
                    <input type="text" class="form-control" formControlName="street">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">City</label>
                    <input type="text" class="form-control" formControlName="city">
                  </div>
                  <div class="col-md-3 mb-3">
                    <label class="form-label">Zip Code</label>
                    <input type="text" class="form-control" formControlName="zip">
                  </div>
                  <div class="col-md-3 mb-3">
                    <label class="form-label">Country</label>
                    <input type="text" class="form-control" formControlName="country">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Phone</label>
                    <input type="text" class="form-control" formControlName="phone">
                  </div>
                </div>
              </form>
            </div>

            <div class="card border-0 shadow-sm p-4 mb-4">
              <h4 class="fw-bold mb-4">Payment Method</h4>
              <div class="mb-4">
                <div class="form-check mb-3">
                  <input class="form-check-input" type="radio" name="paymentOption" id="cod" value="COD" [(ngModel)]="paymentMethod">
                  <label class="form-check-label" for="cod">Cash on Delivery (COD)</label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="radio" name="paymentOption" id="paypal" value="PayPal" [(ngModel)]="paymentMethod">
                  <label class="form-check-label" for="paypal">PayPal</label>
                </div>
              </div>

              <div *ngIf="paymentMethod === 'PayPal'" class="mt-4">
                <ngx-paypal [config]="payPalConfig!"></ngx-paypal>
              </div>

              <div *ngIf="paymentMethod === 'COD'" class="mt-4">
                 <button class="btn btn-dark btn-lg w-100 premium-btn" (click)="placeOrder()" [disabled]="checkoutForm.invalid">Place Order (COD)</button>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card border-0 shadow-sm p-4">
              <h4 class="fw-bold mb-4">Order Summary</h4>
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>{{totalPrice | currency:'INR'}}</span>
              </div>
              <div class="d-flex justify-content-between mb-4 h5 fw-bold text-success">
                <span>Total</span>
                <span>{{totalPrice | currency:'INR'}}</span>
              </div>
              <div class="d-grid mt-4">
                <a routerLink="/cart" class="btn btn-outline-secondary">Back to Cart</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-page {
      background-color: #f8f9fa;
      min-height: 80vh;
    }
    .premium-btn {
      background: linear-gradient(135deg, #333 0%, #000 100%);
      border: none;
    }
  `]
})
export class CheckoutComponent implements OnInit, OnDestroy {
  checkoutForm!: FormGroup;
  paymentMethod: string = 'COD';
  payPalConfig?: IPayPalConfig;
  totalPrice: number = 0;
  cartSubscription?: Subscription;

  constructor(
    private formBuilder: FormBuilder,
    private cartService: CartService,
    private ordersService: OrdersService,
    private productsService: ProductsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this._initCheckoutForm();
    this._getCartTotal();
    this._initPayPal();
  }

  ngOnDestroy(): void {
    this.cartSubscription?.unsubscribe();
  }

  private _initCheckoutForm() {
    this.checkoutForm = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      street: ['', Validators.required],
      city: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required]
    });
  }

  private _getCartTotal() {
    this.cartSubscription = this.cartService.cart$.subscribe(cart => {
      this.totalPrice = 0;
      cart.items.forEach(cartItem => {
        this.productsService.getProduct(cartItem.productId).subscribe(product => {
          this.totalPrice += (product.price || 0) * cartItem.quantity;
          this._initPayPal(); // Re-init PayPal with dynamic price
        });
      });
    });
  }

  private _initPayPal(): void {
      if (this.totalPrice <= 0) return;

    this.payPalConfig = {
      currency: 'INR',
      clientId: 'sb', 
      createOrderOnClient: (data) => <ICreateOrderRequest>{
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: 'INR',
              value: this.totalPrice.toString(),
              breakdown: {
                item_total: {
                  currency_code: 'INR',
                  value: this.totalPrice.toString()
                }
              }
            }
          }
        ]
      },
      advanced: {
        commit: 'true'
      },
      style: {
        label: 'paypal',
        layout: 'vertical'
      },
      onApprove: (data, actions) => {
        actions.order.get().then((details: any) => {
          this.placeOrder('Paid');
        });
      },
      onClientAuthorization: (data) => {
        console.log('Authorization completed');
      },
      onCancel: (data, actions) => {
        console.log('OnCancel', data, actions);
      },
      onError: err => {
        console.log('OnError', err);
      },
      onClick: (data, actions) => {
        console.log('onClick', data, actions);
      },
    };
  }

  placeOrder(status: string = 'Pending') {
    const cart = this.cartService.getCart();
    const orderItems: OrderItem[] = cart.items.map(item => {
      return {
        product: { id: item.productId } as any,
        quantity: item.quantity
      };
    });

    const order: Order = {
      orderItems: orderItems,
      shippingAddress1: this.checkoutForm.value.street,
      city: this.checkoutForm.value.city,
      zip: this.checkoutForm.value.zip,
      country: this.checkoutForm.value.country,
      phone: this.checkoutForm.value.phone,
      status: status,
      totalPrice: this.totalPrice.toString()
    };

    this.ordersService.createOrder(order).subscribe(() => {
      this.cartService.emptyCart();
      this.router.navigate(['/admin/orders']); // Navigate to admin orders for now to track
      alert('Order placed successfully!');
    });
  }
}
