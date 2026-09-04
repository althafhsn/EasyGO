import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})

export class ProductCard {


  @Input() productId: number = 0;
  @Input() productName: string = '';
  @Input() price: number = 0;
  @Input() imageUrl: string = '';

  // Send event up to the parent
  @Output() addToCart =
    new EventEmitter<string>();

  constructor(
    private productService: ProductService
  ) { }


  notifyAddToCart(event: Event) {
    event.stopPropagation();
    this.addToCart.emit(this.productName);
  }
  deleteProduct(productId: number) {

    this.productService.deleteProductById(productId).subscribe({
      next: (response) => {
        console.log('Product deleted successfully:', response);
        // Optionally, you can emit an event to notify the parent component about the deletion
      },
      error: (error) => {
        console.error('Error deleting product:', error);
      }
    });
  }
}
