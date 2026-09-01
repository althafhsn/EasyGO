import { CurrencyPipe, DecimalPipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Component, Input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Highlight } from '../../directives/highlight';
import { ShortTextPipe } from '../../pipes/short-text-pipe';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-card',
  imports: [NgClass, NgStyle, Highlight, UpperCasePipe, CurrencyPipe, DecimalPipe, ShortTextPipe, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})

export class ProductCard {

  @Input() productId: number = 0;
  @Input() productName: string = '';
  @Input() price: number = 0;
  @Input() imageUrl: string = '';
  @Input() inStock: boolean = true;
  @Input() description: string = '';

  // Module 04 — the store now prices in Sri Lankan rupees
  readonly usdToLkr = 320;

  // Is the full description showing, or the shortText version?
  showFullDescription = false;

  // API images are hosted elsewhere and can fail - show a placeholder if they do
  imageFailed = signal(false);

  // Module 05 - the card talks to the service directly, no @Output relay
  constructor(private productService: ProductService) {}

  get priceInLkr() {
    return this.price * this.usdToLkr;
  }

  get totalInLkr() {
    return (this.price + 50) * this.usdToLkr;
  }

  toggleDescription() {
    this.showFullDescription = !this.showFullDescription;
  }

  // qty comes straight from the #qtyInput element in the template
  notifyAddToCart(qty: string) {
    this.productService.addToCart(this.productName, Number(qty) || 1);
  }
}
