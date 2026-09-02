import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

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

notifyAddToCart(event: Event) {
  event.stopPropagation();
  this.addToCart.emit(this.productName);
}

}
