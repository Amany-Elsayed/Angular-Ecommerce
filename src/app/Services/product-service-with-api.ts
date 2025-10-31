import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iproduct } from '../Models/iproduct';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductServiceWithApi {
  // baseURL: string = `http://localhost:3000/products`
  baseURL: string = `${environment.baseURL}/products`

  constructor(private httpClient: HttpClient) { }

  getAllProducts(): Observable<Iproduct []>{
    return this.httpClient.get<Iproduct[]>(this.baseURL)
  }

  getProductsByCategoryID(catID: number): Observable<Iproduct []> {
    return this.httpClient.get<Iproduct []>(`${this.baseURL}?CategoryID=${catID}`)
  }

  getProductByID(prdId: string): Observable<Iproduct>{
    return this.httpClient.get <Iproduct>(`${this.baseURL}/${prdId}`)
  }

  addProduct(product: Iproduct): Observable<Iproduct>{
    return this.httpClient.post<Iproduct>(`${this.baseURL}`, product)
  }

  updateProduct(id: number, product:Iproduct): Observable<Iproduct> {
    return this.httpClient.put<Iproduct>(`${this.baseURL}/${id}`, product)
  }

  deleteProduct(id: number): Observable<any>{
    return this.httpClient.delete<any>(`${this.baseURL}/${id}`)
  }
}
