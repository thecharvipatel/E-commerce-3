import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { LocalstorageService } from '../services/localstorage.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const tokenService = inject(LocalstorageService);
  const token = tokenService.getToken();

  if (token) {
    const tokenDecode = JSON.parse(atob(token.split('.')[1]));
    if (tokenDecode.isAdmin && !_tokenExpired(tokenDecode.exp)) {
        return true;
    }
  }

  router.navigate(['/login']);
  return false;
};

function _tokenExpired(expiration: number): boolean {
  return Math.floor(new Date().getTime() / 1000) >= expiration;
}
