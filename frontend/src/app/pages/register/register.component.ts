import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../models/user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="register-page py-5">
      <div class="container py-5">
        <div class="row justify-content-center">
          <div class="col-md-6">
            <div class="card border-0 shadow-lg p-5">
              <div class="text-center mb-5">
                <h1 class="logo mb-3">ELECTRO</h1>
                <p class="text-muted">Create your account to start shopping.</p>
              </div>
              
              <form [formGroup]="registerForm">
                <div class="row">
                  <div class="col-md-12 mb-3">
                    <label class="form-label fw-bold">Full Name</label>
                    <input type="text" class="form-control" formControlName="name">
                  </div>
                  <div class="col-md-12 mb-3">
                    <label class="form-label fw-bold">Email</label>
                    <input type="email" class="form-control" formControlName="email">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">Password</label>
                    <input type="password" class="form-control" formControlName="password">
                  </div>
                  <div class="col-md-6 mb-4">
                    <label class="form-label fw-bold">Phone</label>
                    <input type="text" class="form-control" formControlName="phone">
                  </div>
                </div>

                <div class="d-grid mb-4">
                  <button class="btn btn-dark btn-lg premium-btn" (click)="onSubmit()" [disabled]="registerForm.invalid || loading">
                    <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                    Sign Up
                  </button>
                </div>

                <div class="text-center">
                  <p class="text-muted">Already have an account? <a routerLink="/login" class="text-warning fw-bold text-decoration-none">Login</a></p>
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
    .register-page {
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
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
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
    this.registerForm = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) return;
    this.loading = true;
    this.error = '';

    const user: User = this.registerForm.value;
    this.authService.register(user).subscribe({
      next: () => {
        alert('Account created! Please login.');
        this.router.navigate(['/login']);
      },
      error: err => {
        this.error = 'Registration failed. Try again.';
        this.loading = false;
      }
    });
  }
}
