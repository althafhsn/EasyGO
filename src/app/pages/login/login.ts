import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { logIn } from '../../guards/auth-guard';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private router: Router) {}

  onLogin() {
    logIn();
    // navigate from code, instead of from a routerLink in the template
    this.router.navigate(['/cart']);
  }
}
