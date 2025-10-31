import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryServices } from '../../Services/category-services';
import { Icategory } from '../../Models/icategory';
import { ProductServiceWithApi } from '../../Services/product-service-with-api';
import { Iproduct } from '../../Models/iproduct';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categories',
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit{

  categories: Icategory [] = []
  selectedCatId: number = 0
  products: Iproduct [] = []

  constructor(private categoryServices: CategoryServices, private productWithApi: ProductServiceWithApi, private router: Router){ }

  ngOnInit(): void {
    this.categoryServices.getAllCateogories().subscribe({
      next: data => this.categories = data,
      error: err => console.log(err)      
    })
  }

  get selectedCatName(): string{
    if(!this.selectedCatId || this.selectedCatId == 0){
      return "all"
    }
    const category = this.categories.find(cat => cat.catId == +this.selectedCatId)
    return category? category.category: "null"
  }

  CategoryChange() {
    if(this.selectedCatId == 0){
      this.router.navigate(["/products"])
      this.loadAllProducts()
    } else {
      this.router.navigate(["/products"], {queryParams: {CategoryID: this.selectedCatId}})

      this.productWithApi.getProductsByCategoryID(this.selectedCatId).subscribe({
        next: data => this.products = data,
        error: err => console.log(err)        
      })
    }
  }

  loadAllProducts(){
    this.productWithApi.getAllProducts().subscribe({
      next: data => this.products = data,
      error: err => console.log(err)
    })
  }
}

