import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { LocalstorageService } from '../../services/localstorage.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark premium-nav">
      <div class="container">
        <a class="navbar-brand logo" routerLink="/">ELECTRO</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/products" routerLinkActive="active">Products</a>
            </li>
          </ul>
          <div class="d-flex align-items-center">
            <a routerLink="/cart" class="cart-icon me-4">
              <i class="fa fa-shopping-cart"></i>
              <span class="badge rounded-pill bg-danger" *ngIf="cartCount > 0">{{cartCount}}</span>
            </a>
            
            <ng-container *ngIf="isLoggedIn; else loginBtn">
               <a routerLink="/admin" class="btn btn-outline-warning btn-sm me-2" *ngIf="isAdmin">Admin</a>
               <button class="btn btn-outline-light btn-sm" (click)="logout()">Logout</button>
            </ng-container>

            <ng-template #loginBtn>
               <a routerLink="/login" class="btn btn-warning btn-sm fw-bold">Login</a>
            </ng-template>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .premium-nav {
      padding: 1rem 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      background: linear-gradient(90deg, #1a1a1a 0%, #333 100%) !important;
    }
    .logo {
      font-weight: 800;
      letter-spacing: 2px;
      font-size: 1.5rem;
      color: #ffef3c !important;
    }
    .nav-link {
      font-weight: 500;
      transition: color 0.3s ease;
    }
    .nav-link:hover, .nav-link.active {
      color: #ffef3c !important;
    }
    .cart-icon {
      position: relative;
      color: white;
      font-size: 1.2rem;
      text-decoration: none;
    }
    .cart-icon .badge {
      position: absolute;
      top: -8px;
      right: -12px;
      font-size: 0.7rem;
    }
  `]
})
export class HeaderComponent implements OnInit, OnDestroy {
  cartCount = 0;
  isLoggedIn = false;
  isAdmin = false;
  subs: Subscription[] = [];

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private tokenService: LocalstorageService
  ) {}

  ngOnInit(): void {
    this.subs.push(
      this.cartService.cart$.subscribe(cart => {
        this.cartCount = cart.items.reduce((acc, item) => acc + item.quantity, 0);
      })
    );

    this.subs.push(
      this.authService.isLoggedIn$.subscribe(state => {
        this.isLoggedIn = state;
        if (state) {
            const token = this.tokenService.getToken();
            if (token) {
                const tokenDecode = JSON.parse(atob(token.split('.')[1]));
                this.isAdmin = tokenDecode.isAdmin;
            }
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  logout() {
    this.authService.logout();
  }
}
