import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Iproduct } from '../../Models/iproduct';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductCard } from "../../directives/product-card";
import { ProductServices } from '../../Services/product-services';
import { Router } from '@angular/router';
import { ProductServiceWithApi } from '../../Services/product-service-with-api';

@Component({
  selector: 'app-products',
  imports: [FormsModule, CommonModule, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit{
  clientName: string = "Amany"
  Logo: string = "shopping-logo-design_852937-4657.jpg"
  isPerchased: boolean = false
  @Input() selectedCategoryId: number = 0
  @Output() productBuy = new EventEmitter<Iproduct>()
  today: Date = new Date();
  productList: Iproduct [] = []

  constructor(public productServices: ProductServices, public router: Router, private productWithApi: ProductServiceWithApi){ }


  ngOnInit(): void {
    
      this.productWithApi.getAllProducts().subscribe({
        next: data => this.productList = data,
        error: err => console.log(err) 
      })

      
      
  }


  // get filteredProducts(): Iproduct[] {
  //   if (this.selectedCategory === 'all') {
  //     return this.productList;
  //   } else {
  //     return this.productList.filter(p => p.category === this.selectedCategory);
  //   }
  // }
  get filteredProducts(): Iproduct[] {
    if (this.selectedCategoryId == 0) {
      return this.productList;
    } else {
      return this.productList.filter(
        product => product.catId == this.selectedCategoryId
      );
    }
  }

  // get filteredProducts(): Iproduct[] {
  //   return this.productList
  // }


  // buyNow(product: any) {
  //     if (product.quantity > 0) {
  //     product.quantity--;
  //     this.isPerchased = !this.isPerchased;
  //     this.productBuy.emit(product)
  //   }
  // }

  buyNow(product: Iproduct){
    const updated = this.productServices.buyProduct(product);
    if (updated) {
      this.isPerchased = !this.isPerchased;
      this.productBuy.emit(updated);
    }
  }

  goToDetails(id: number){
    this.router.navigate(["/product", id])
  }

  deleteProduct(id: number) {
  if (confirm('Are you sure you want to delete this product?')) {
      this.productWithApi.deleteProduct(id).subscribe({
        next: () => {
          console.log(`Product ${id} deleted successfully`);
          this.productList = this.productList.filter(p => p.id !== id);
        },
        error: err => {
          console.error('Error deleting product:', err);
          alert('Failed to delete the product. Please check the console for details.');
        }
      });
    }
  }

  goToEdit(id: number): void {
    this.router.navigate(['/admin/editproduct', id]);
  }

}
