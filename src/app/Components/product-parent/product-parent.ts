import { Component } from '@angular/core';
import { Products } from "../products/products";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ICartItem, Iproduct } from '../../Models/iproduct';
import { CreditCardNumberPipe } from '../../Pipes/credit-card-number-pipe';

@Component({
  selector: 'app-product-parent',
  imports: [Products, FormsModule, CommonModule, CreditCardNumberPipe],
  templateUrl: './product-parent.html',
  styleUrl: './product-parent.css'
})
export class ProductParent {
  clientName: string = "Amany"
  isPerchased: boolean = false
  selectedCategory: number = 0
  Logo: string = "shopping-logo-design_852937-4657.jpg"
  cardNumber: number = 1234567812345678;

  cart: ICartItem[] = []

  addProduct(prd: Iproduct) {
    const exist = this.cart.find(item => item.id === prd.id);
    if (exist) {
      exist.count++;
    }else{this.cart.push({ ...prd, count: 1 })}
  }

  getCartTotal(): number {
    let total = 0;
    for (const item of this.cart) {
      total += item.price * item.count;
    }
    return total;
  }

}
