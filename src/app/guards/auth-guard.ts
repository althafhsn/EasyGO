import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

// Demo flag only - a real app asks a backend, not a variable in the browser
let isLoggedIn = false;

export function logIn() {
  isLoggedIn = true;
}

export function logOut() {
  isLoggedIn = false;
}

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  if (isLoggedIn) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
