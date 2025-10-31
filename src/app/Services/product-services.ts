import { Injectable } from '@angular/core';
import { Iproduct } from '../Models/iproduct';
import { Icategory } from '../Models/icategory';

@Injectable({
  providedIn: 'root'
})
export class ProductServices {
  
    productList: Iproduct [] = []
  constructor(){
    this.productList = [
    {id: 1, name: "Samsung A50", quantity: 5, price: 7000, img: "Samsung-Galaxy-A50.jpg", catId: 1},
    {id: 2, name: "Samsung A70", quantity: 1, price: 8000, img: "samsung-galaxy-a70.webp", catId: 1},
    {id: 3, name: "Iphone 15", quantity: 0, price: 10000, img: "iPhone-15-3.webp", catId: 2},
    {id: 4, name: "Iphone 12", quantity: 2, price: 7000, img: "iPhone_12_Black_Pure_Front_iPhone_12_Black_Pure_Back_2-Up_Screen__USEN_1_2048x.webp", catId: 2},
    {id: 5, name: "Oppo Reno 12F", quantity: 6, price: 5000, img: "oppo reno 12f.jpeg", catId: 3},
    {id: 6, name: "Oppo A5 Pro", quantity: 5, price: 7000, img: "oppo a5 pro.jpeg", catId: 3}
    ]
  }

  getAllProducts(): Iproduct []{
    return this.productList
  }

  getProductsByCategory(catId: number): Iproduct[] {
    if (catId === 0) {
      return this.productList;
    }
    return this.productList.filter(p => p.catId === catId);
  }

  getProductById(id: number): Iproduct | undefined {
  return this.productList.find(p => p.id === id);
  }

  buyProduct(product: Iproduct): Iproduct | null {
    const target = this.productList.find(p => p.id === product.id);
    if (target && target.quantity > 0) {
      target.quantity--;
      return target;
    }
    return null;
  }

  // filteredProducts(category: string): Iproduct[] {
  //   if (category === 'all') {
  //     return this.productList;
  //   }
  //   return this.productList.filter(p => p.category === category);
  // }

  getIdList(): number []{
    return this.productList.map(p => p.id)
  }

}
