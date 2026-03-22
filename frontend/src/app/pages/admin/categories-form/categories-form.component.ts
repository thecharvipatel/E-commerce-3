import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CategoriesService } from '../../../services/categories.service';
import { Category } from '../../../models/category';
import { AdminSidebarComponent } from '../../../components/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-categories-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AdminSidebarComponent],
  template: `
    <div class="d-flex">
      <app-admin-sidebar></app-admin-sidebar>
      <div class="flex-grow-1 p-5 bg-light">
        <h1 class="fw-bold mb-5">{{editMode ? 'Edit' : 'Add'}} Category</h1>
        
        <div class="card border-0 shadow-sm p-4">
          <form [formGroup]="form">
            <div class="mb-4">
              <label class="form-label fw-bold">Name</label>
              <input type="text" class="form-control" formControlName="name">
            </div>
            <div class="mb-4">
              <label class="form-label fw-bold">Icon</label>
              <input type="text" class="form-control" formControlName="icon" placeholder="e.g. fa-laptop">
            </div>
            <div class="mb-4">
              <label class="form-label fw-bold">Color</label>
              <input type="color" class="form-control form-control-color w-100" formControlName="color">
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
export class CategoriesFormComponent implements OnInit {
  form!: FormGroup;
  editMode = false;
  currentCategoryId?: string;

  constructor(
    private formBuilder: FormBuilder,
    private categoriesService: CategoriesService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit(): void {
    this._initForm();
    this._checkEditMode();
  }

  private _initForm() {
    this.form = this.formBuilder.group({
      name: ['', Validators.required],
      icon: ['', Validators.required],
      color: ['#000000']
    });
  }

  private _checkEditMode() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.editMode = true;
        this.currentCategoryId = params['id'];
        this.categoriesService.getCategory(params['id']).subscribe(category => {
          this.form.patchValue({
            name: category.name,
            icon: category.icon,
            color: category.color
          });
        });
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    const category: Category = {
      id: this.currentCategoryId,
      name: this.form.value.name,
      icon: this.form.value.icon,
      color: this.form.value.color
    };

    if (this.editMode) {
      this.categoriesService.updateCategory(category).subscribe(() => {
        this.router.navigate(['/admin/categories']);
      });
    } else {
      this.categoriesService.createCategory(category).subscribe(() => {
        this.router.navigate(['/admin/categories']);
      });
    }
  }

  onCancel() {
    this.location.back();
  }
}
