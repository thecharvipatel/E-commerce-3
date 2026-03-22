import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoriesService } from '../../../services/categories.service';
import { Category } from '../../../models/category';
import { AdminSidebarComponent } from '../../../components/admin-sidebar/admin-sidebar.component';

@Component({
  selector: 'app-categories-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AdminSidebarComponent],
  template: `
    <div class="d-flex">
      <app-admin-sidebar></app-admin-sidebar>
      <div class="flex-grow-1 p-5 bg-light">
        <div class="d-flex justify-content-between align-items-center mb-5">
           <h1 class="fw-bold m-0">Categories</h1>
           <a routerLink="/admin/categories/form" class="btn btn-primary">
             <i class="fa fa-plus me-2"></i> New Category
           </a>
        </div>
        
        <div class="card border-0 shadow-sm">
          <div class="card-body p-0">
            <table class="table table-hover m-0">
              <thead class="table-dark">
                <tr>
                  <th class="ps-4">Name</th>
                  <th>Icon</th>
                  <th>Color</th>
                  <th class="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let category of categories">
                  <td class="ps-4 fw-bold">{{category.name}}</td>
                  <td><i class="fa {{category.icon}}"></i></td>
                  <td>
                    <span class="badge" [style.background-color]="category.color">{{category.color}}</span>
                  </td>
                  <td class="text-end pe-4">
                    <button class="btn btn-outline-primary btn-sm me-2" [routerLink]="['/admin/categories/form', category.id]">
                      <i class="fa fa-pencil"></i>
                    </button>
                    <button class="btn btn-outline-danger btn-sm" (click)="deleteCategory(category.id!)">
                      <i class="fa fa-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .table th {
      font-weight: 600;
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 1px;
    }
    .table td {
      vertical-align: middle;
      padding: 1rem 0.5rem;
    }
  `]
})
export class CategoriesListComponent implements OnInit {
  categories: Category[] = [];

  constructor(private categoriesService: CategoriesService) {}

  ngOnInit(): void {
    this._getCategories();
  }

  deleteCategory(categoryId: string) {
    if(confirm('Are you sure you want to delete this category?')) {
      this.categoriesService.deleteCategory(categoryId).subscribe(() => {
        this._getCategories();
      });
    }
  }

  private _getCategories() {
    this.categoriesService.getCategories().subscribe(cats => {
      this.categories = cats;
    });
  }
}
