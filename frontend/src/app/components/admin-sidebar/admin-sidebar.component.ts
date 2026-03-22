import { Component } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="admin-sidebar bg-dark text-white p-4">
      <h3 class="fw-bold mb-5 text-warning">Admin Panel</h3>
      <ul class="nav flex-column">
        <li class="nav-item mb-3">
          <a class="nav-link text-white" routerLink="/admin" [routerLinkActiveOptions]="{exact: true}" routerLinkActive="active">
            <i class="fa fa-dashboard me-2"></i> Dashboard
          </a>
        </li>
        <li class="nav-item mb-3">
          <a class="nav-link text-white" routerLink="/admin/products" routerLinkActive="active">
            <i class="fa fa-shopping-bag me-2"></i> Products
          </a>
        </li>
        <li class="nav-item mb-3">
          <a class="nav-link text-white" routerLink="/admin/categories" routerLinkActive="active">
            <i class="fa fa-list me-2"></i> Categories
          </a>
        </li>
        <li class="nav-item mb-3">
          <a class="nav-link text-white" routerLink="/admin/orders" routerLinkActive="active">
            <i class="fa fa-shopping-cart me-2"></i> Orders
          </a>
        </li>
        <li class="nav-item mt-5">
          <a class="nav-link text-warning" routerLink="/">
            <i class="fa fa-arrow-left me-2"></i> Back to Site
          </a>
        </li>
        <li class="nav-item mt-2">
          <a class="nav-link text-danger" (click)="logout()" style="cursor: pointer;">
            <i class="fa fa-sign-out me-2"></i> Logout
          </a>
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .admin-sidebar {
      min-height: 100vh;
      width: 250px;
    }
    .nav-link {
      font-size: 1.1rem;
      transition: all 0.3s;
      border-radius: 8px;
    }
    .nav-link:hover, .nav-link.active {
      background-color: rgba(255, 255, 255, 0.1);
      color: #ffef3c !important;
    }
  `]
})
export class AdminSidebarComponent {
  constructor(private authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}
