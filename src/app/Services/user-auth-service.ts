import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
  private baseUrl = "http://localhost:3000/users"
  userLoggedBehavior: BehaviorSubject<boolean>

  constructor(private httpClient: HttpClient){
    this.userLoggedBehavior = new BehaviorSubject<boolean>(this.isUserLogged)
  }

  register(userData: any): Observable<any>{
    return this.httpClient.post(this.baseUrl, userData)
  }

  login(email: string, password: string) {
    this.httpClient.get<any[]>(`${this.baseUrl}?email=${email}&password=${password}`).subscribe(users => {
      if (users.length > 0) {
        localStorage.setItem('token', '12345')
        this.userLoggedBehavior.next(true)
      } else {
        this.userLoggedBehavior.next(false)
      }
    });
  }

  logout(){
    localStorage.removeItem('token')
    this.userLoggedBehavior.next(false)
  }

  get isUserLogged(): boolean{
    return localStorage.getItem('token')? true:false
  }

  getUserLogStatus(): Observable<boolean>{
    return this.userLoggedBehavior.asObservable()
  }
}
