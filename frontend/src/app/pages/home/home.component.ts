import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { ProductItemComponent } from '../../components/product-item/product-item.component';
import { Product } from '../../models/product';
import { Category } from '../../models/category';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductItemComponent, RouterLink],
  template: `
    <div class="home-page">
      <!-- Hero Section -->
      <section class="hero-section text-center text-white py-5">
        <div class="container py-5">
          <h1 class="display-3 fw-bold mb-4">The Future of Electronics</h1>
          <p class="lead mb-5">Discover premium gadgets and accessories at ELECTRO.</p>
          <a routerLink="/products" class="btn btn-warning btn-lg px-5 fw-bold">Shop Now</a>
        </div>
      </section>

      <!-- Featured Categories -->
      <section class="categories-section py-5">
        <div class="container">
          <h2 class="text-center mb-5 fw-bold">Shop by Category</h2>
          <div class="row g-4">
            <div class="col-md-3" *ngFor="let category of categories">
              <div class="category-card text-center p-4" [style.background-color]="category.color" [routerLink]="['/category', category.id]">
                <i class="fa {{category.icon}} mb-3 fs-1"></i>
                <h4>{{category.name}}</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Products -->
      <section class="products-section py-5 bg-light">
        <div class="container">
          <h2 class="text-center mb-5 fw-bold">Featured Products</h2>
          <div class="row g-4">
            <div class="col-md-3" *ngFor="let product of featuredProducts">
              <app-product-item [product]="product"></app-product-item>
            </div>
          </div>
          <div class="text-center mt-5">
            <a routerLink="/products" class="btn btn-dark btn-lg px-5">See All Products</a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .hero-section {
      background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=2070') center/cover;
      min-height: 500px;
      display: flex;
      align-items: center;
    }
    .category-card {
      border-radius: 15px;
      cursor: pointer;
      transition: transform 0.3s;
      color: white;
    }
    .category-card:hover {
      transform: scale(1.05);
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  categories: Category[] = [];

  constructor(
    private productsService: ProductsService,
    private categoriesService: CategoriesService
  ) {}

  ngOnInit(): void {
    this.productsService.getFeaturedProducts(4).subscribe(products => {
      this.featuredProducts = products;
    });
    this.categoriesService.getCategories().subscribe(categories => {
      this.categories = categories;
    });
  }
}
