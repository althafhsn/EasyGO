import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterOutlet],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {}
