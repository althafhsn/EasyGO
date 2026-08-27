import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  constructor(private productService: ProductService) {}

  get items() {
    return this.productService.getCartItems();
  }

  get totalItems(): number {
    return this.productService.getCart().length;
  }

  clearCart() {
    this.productService.clearCart();
  }
}
