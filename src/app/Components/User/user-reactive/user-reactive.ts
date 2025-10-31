import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserAuthService } from '../../../Services/user-auth-service';

@Component({
  selector: 'app-user-reactive',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './user-reactive.html',
  styleUrl: './user-reactive.css'
})
export class UserReactive implements OnInit{

  userForm: FormGroup
  userLog: boolean = true

  constructor(private formBuilder: FormBuilder, private userAuth: UserAuthService){
    this.userForm = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^01[0-9]{9}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  ngOnInit(): void {
    this.userLog = this.userAuth.isUserLogged
  }

  get fullName(){
    return this.userForm.get('fullName')
  }

  get email() {
    return this.userForm.get('email')
  }

  get phoneNumber() {
    return this.userForm.get("phoneNumber")
  }

  get password() {
    return this.userForm.get('password')
  }

  loginFunc() {
    if (this.userForm.invalid) return

    const { email, password } = this.userForm.value

    this.userAuth.login(email, password)
    this.userAuth.userLoggedBehavior.subscribe(isLogged => {
      this.userLog = isLogged
    });
  }


  logoutFunc() {
    this.userAuth.logout()
    this.userLog = this.userAuth.isUserLogged
  }
}
