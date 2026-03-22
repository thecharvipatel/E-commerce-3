import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductsService } from '../../../services/products.service';
import { CategoriesService } from '../../../services/categories.service';
import { Category } from '../../../models/category';
import { AdminSidebarComponent } from '../../../components/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-products-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AdminSidebarComponent],
  template: `
    <div class="d-flex">
      <app-admin-sidebar></app-admin-sidebar>
      <div class="flex-grow-1 p-5 bg-light">
        <h1 class="fw-bold mb-5">{{editMode ? 'Edit' : 'Add'}} Product</h1>
        
        <div class="card border-0 shadow-sm p-4">
          <form [formGroup]="form">
            <div class="row">
              <div class="col-md-6 mb-4">
                <label class="form-label fw-bold">Name</label>
                <input type="text" class="form-control" formControlName="name">
              </div>
              <div class="col-md-6 mb-4">
                <label class="form-label fw-bold">Brand</label>
                <input type="text" class="form-control" formControlName="brand">
              </div>
              <div class="col-md-4 mb-4">
                <label class="form-label fw-bold">Price</label>
                <input type="number" class="form-control" formControlName="price">
              </div>
              <div class="col-md-4 mb-4">
                <label class="form-label fw-bold">Stock</label>
                <input type="number" class="form-control" formControlName="countInStock">
              </div>
              <div class="col-md-4 mb-4">
                <label class="form-label fw-bold">Category</label>
                <select class="form-select" formControlName="category">
                  <option *ngFor="let category of categories" [value]="category.id">{{category.name}}</option>
                </select>
              </div>
              <div class="col-12 mb-4">
                <label class="form-label fw-bold">Description</label>
                <textarea class="form-control" formControlName="description" rows="3"></textarea>
              </div>
              <div class="col-12 mb-4">
                <label class="form-label fw-bold">Image</label>
                <input type="file" class="form-control" (change)="onImageUpload($event)">
                <div class="mt-3" *ngIf="imageDisplay">
                  <img [src]="imageDisplay" width="150" class="rounded shadow-sm">
                </div>
              </div>
              <div class="col-12 mb-4">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" formControlName="isFeatured" id="isFeatured">
                  <label class="form-check-label" for="isFeatured">Is Featured</label>
                </div>
              </div>
            </div>
            
            <div class="d-flex gap-2">
              <button class="btn btn-primary px-4" (click)="onSubmit()" [disabled]="form.invalid">
                {{editMode ? 'Update' : 'Create'}}
              </button>
              <button class="btn btn-outline-secondary px-4" (click)="onCancel()">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ProductsFormComponent implements OnInit {
  form!: FormGroup;
  editMode = false;
  currentProductId?: string;
  categories: Category[] = [];
  imageDisplay?: string | ArrayBuffer | null;

  constructor(
    private formBuilder: FormBuilder,
    private productsService: ProductsService,
    private categoriesService: CategoriesService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit(): void {
    this._initForm();
    this._getCategories();
    this._checkEditMode();
  }

  private _initForm() {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      brand: ['', Validators.required],
      price: ['', Validators.required],
      category: ['', Validators.required],
      countInStock: ['', Validators.required],
      description: ['', Validators.required],
      image: [''],
      isFeatured: [false]
    });
  }

  private _getCategories() {
    this.categoriesService.getCategories().subscribe(cats => {
      this.categories = cats;
    });
  }

  private _checkEditMode() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editMode = true;
        this.currentProductId = params['id'];
        this.productsService.getProduct(params['id']).subscribe(product => {
          this.form.patchValue({
            name: product.name,
            brand: product.brand,
            price: product.price,
            category: product.category?.id,
            countInStock: product.countInStock,
            description: product.description,
            isFeatured: product.isFeatured
          });
          this.imageDisplay = product.image;
        });
      }
    });
  }

  onImageUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.form.patchValue({ image: file });
      this.form.get('image')?.updateValueAndValidity();
      const reader = new FileReader();
      reader.onload = () => {
        this.imageDisplay = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const productFormData = new FormData();
    Object.keys(this.form.controls).forEach((key) => {
      productFormData.append(key, this.form.get(key)?.value);
    });

    if (this.editMode) {
      this.productsService.updateProduct(productFormData, this.currentProductId!).subscribe(() => {
        this.router.navigate(['/admin/products']);
      });
    } else {
      this.productsService.createProduct(productFormData).subscribe(() => {
        this.router.navigate(['/admin/products']);
      });
    }
  }

  onCancel() {
    this.location.back();
  }
}
