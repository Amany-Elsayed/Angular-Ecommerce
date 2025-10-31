import { Component, OnDestroy, OnInit } from '@angular/core';
import { ProductServices } from '../../Services/product-services';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from '../../Models/iproduct';
import { Location } from '@angular/common';
import { ProductServiceWithApi } from '../../Services/product-service-with-api';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit{

  product?: Iproduct

  productId: number = 0

  productIdArr: number [] = []

  currentIndex: number = 0

  constructor(public activatedRoute: ActivatedRoute, public router: Router, public location: Location, private productServiceWithApi: ProductServiceWithApi){}

  ngOnInit(): void {
    // const id = Number(this.route.snapshot.paramMap.get('id')) || 0
    // this.product = this.productServices.getProductById(id)

    // this.productIdArr = this.productServices.getIdList()

    //   this.activatedRoute.paramMap.subscribe(param => {
    //   this.productId = Number(param.get("id")) || 0
    //   let prd = this.productServices.getProductById(this.productId)

    //   if(prd){
    //     this.product = prd
    //   }else{
    //     this.router.navigate(["**"])
    //   }
    // })

    // this.activatedRoute.paramMap.subscribe(param => {
    //   this.productId = Number(param.get("id")) || 0

      this.productServiceWithApi.getAllProducts().subscribe({
        next: (data) => {
          this.productIdArr = data.map(p => p.id)
          this.activatedRoute.paramMap.subscribe(param => {
            this.productId = Number(param.get("id"))
            this.currentIndex = this.productIdArr.indexOf(this.productId)

            this.productServiceWithApi.getProductByID(String(this.productId)).subscribe({
              next: data => this.product = data,
              error: err => {
                console.log(err);
                this.router.navigate(["**"])
              }
        })
    })
  },
  error: err => console.log(err)
   
})
}

  prevFunc(){
    this.currentIndex = this.productIdArr.findIndex(item => item == this.productId)
    this.router.navigate(["product", this.productIdArr[--this.currentIndex]])
  }

  nextFunc(){
    this.currentIndex = this.productIdArr.findIndex(item => item == this.productId)
    this.router.navigate(["product", this.productIdArr[++this.currentIndex]])
  }


  // goBack(){
  //   this.location.back()
  // }
}
