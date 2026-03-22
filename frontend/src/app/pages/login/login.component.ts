import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="login-page py-5">
      <div class="container container-content">
        <div class="row justify-content-center">
          <div class="col-md-5">
            <div class="card border-0 shadow-lg p-5">
              <div class="text-center mb-5">
                <h1 class="logo mb-3">ELECTRO</h1>
                <p class="text-muted">Welcome back! Please login to your account.</p>
              </div>
              
              <form [formGroup]="loginForm">
                <div class="mb-4">
                  <label class="form-label fw-bold">Email Address</label>
                  <input type="email" class="form-control" formControlName="email">
                  <div class="text-danger small mt-1" *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
                    Invalid email address
                  </div>
                </div>
                <div class="mb-4">
                  <label class="form-label fw-bold">Password</label>
                  <input type="password" class="form-control" formControlName="password">
                </div>
                
                <div class="mb-4 text-end">
                   <a href="#" class="text-warning text-decoration-none small">Forgot Password?</a>
                </div>

                <div class="d-grid mb-4">
                  <button class="btn btn-dark btn-lg premium-btn" (click)="onSubmit()" [disabled]="loginForm.invalid || loading">
                    <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                    Login
                  </button>
                </div>

                <div class="text-center">
                  <p class="text-muted">Don't have an account? <a routerLink="/register" class="text-warning fw-bold text-decoration-none">Sign Up</a></p>
                </div>
              </form>
              
              <div class="alert alert-danger mt-4" *ngIf="error">
                 {{error}}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      background: linear-gradient(135deg, #1a1a1a 0%, #333 100%);
      min-height: 90vh;
      display: flex;
      align-items: center;
    }
    .card {
      border-radius: 20px;
    }
    .logo {
      font-weight: 800;
      color: #000;
      letter-spacing: 2px;
    }
    .premium-btn {
      background: linear-gradient(135deg, #333 0%, #000 100%);
      border: none;
    }
  `]
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  error = '';

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this._initForm();
  }

  private _initForm() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;
    this.loading = true;
    this.error = '';

    const { email, password } = this.loginForm.value;
    this.authService.login(email, password).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: err => {
        this.error = 'Invalid email or password';
        this.loading = false;
      }
    });
  }
}
