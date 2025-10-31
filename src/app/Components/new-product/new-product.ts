import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../Models/iproduct';
import { Icategory } from '../../Models/icategory';
import { ProductServiceWithApi } from '../../Services/product-service-with-api';
import { CategoryServices } from '../../Services/category-services';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { identifierName } from '@angular/compiler';

@Component({
  selector: 'app-new-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './new-product.html',
  styleUrl: './new-product.css'
})
export class NewProduct implements OnInit{

  product: Iproduct = {
    id: 0,
    name: '',
    price: 0,
    quantity: 0,
    img: '',
    catId: 0
  }
  categories: Icategory[] = []
  isEdit: boolean = false

  constructor(private productWithApi: ProductServiceWithApi, private categoryservice: CategoryServices,private activatedRoute: ActivatedRoute , private router: Router) { }

  ngOnInit(): void {
    this.categoryservice.getAllCateogories().subscribe({
      next: data => this.categories = data,
      error: err => console.log(err)
    })
  }

  submit(form?: NgForm){
      if (!this.product.name || !this.product.price || !this.product.catId) {
        alert('Please fill in all required fields.');
        return;
      }

       this.productWithApi.getAllProducts().subscribe({
          next: products => {
            const maxId = Math.max(...products.map(p => Number(p.id)), 0);
            this.product.id = maxId + 1;

            const productToSend = {...this.product, id: String(this.product.id)} as any

            this.productWithApi.addProduct(productToSend).subscribe({
              next: newProduct => {
                console.log('Product added:', newProduct);
                alert('Product added successfully!');
                this.router.navigate(['/products']);
              },
              error: err => {
                console.error('Error adding product:', err);
                alert('Failed to add product.');
              }
            });
          },
        error: err => console.error('Error fetching products for ID generation:', err)
      });

    }
  }
