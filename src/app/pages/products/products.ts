import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {}
