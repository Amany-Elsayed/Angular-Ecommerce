import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Icategory } from '../Models/icategory';

@Injectable({
  providedIn: 'root'
})
export class CategoryServices {


  baseURL: string = `${environment.baseURL}/categories`

  constructor(private httpClient: HttpClient) { }

  getAllCateogories(): Observable <Icategory []>{
    return this.httpClient.get <Icategory []>(`${this.baseURL}`)
  }

}
