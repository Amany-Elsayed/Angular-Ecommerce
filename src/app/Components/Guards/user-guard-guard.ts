import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserAuthService } from '../../Services/user-auth-service';

export const userGuardGuard: CanActivateFn = (route, state) => {
  const userAuth = inject(UserAuthService)
  const router = inject(Router)

  if(userAuth.isUserLogged){
    return true
  } else {
    alert('please login first')
    router.navigate(['/userReactive'])
    return false
  }
  return true;
};
