import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { ProductItemComponent } from '../../components/product-item/product-item.component';
import { Product } from '../../models/product';
import { Category } from '../../models/category';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductItemComponent, RouterLink],
  template: `
    <div class="product-list-page py-5">
      <div class="container">
        <div class="row">
          <!-- Sidebar Filters -->
          <div class="col-md-3">
            <h4 class="mb-4 fw-bold">Categories</h4>
            <div class="list-group mb-4">
              <a routerLink="/products" class="list-group-item list-group-item-action" [class.active]="!currentCategoryId">All Products</a>
              <a *ngFor="let category of categories" 
                 [routerLink]="['/category', category.id]" 
                 class="list-group-item list-group-item-action"
                 [class.active]="category.id === currentCategoryId">
                 {{category.name}}
              </a>
            </div>
          </div>

          <!-- Product Grid -->
          <div class="col-md-9">
            <div class="row g-4" *ngIf="products.length > 0; else noProducts">
              <div class="col-md-4" *ngFor="let product of products">
                <app-product-item [product]="product"></app-product-item>
              </div>
            </div>
            <ng-template #noProducts>
              <div class="text-center py-5">
                <i class="fa fa-search fs-1 mb-3 text-muted"></i>
                <h3 class="text-muted">No products found in this category.</h3>
              </div>
            </ng-template>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .list-group-item.active {
      background-color: #333;
      border-color: #333;
    }
    .product-list-page {
      background-color: #f8f9fa;
      min-height: 80vh;
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  currentCategoryId: string | null = null;

  constructor(
    private productsService: ProductsService,
    private categoriesService: CategoriesService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.currentCategoryId = params['categoryid'];
      this._getProducts(this.currentCategoryId ? [this.currentCategoryId] : undefined);
    });
    this._getCategories();
  }

  private _getProducts(categoriesFilter?: string[]) {
    this.productsService.getProducts(categoriesFilter).subscribe(products => {
      this.products = products;
    });
  }

  private _getCategories() {
    this.categoriesService.getCategories().subscribe(categories => {
      this.categories = categories;
    });
  }
}
