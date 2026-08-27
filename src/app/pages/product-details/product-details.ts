import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, UpperCasePipe, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {

  productId = 0;
  product: Product | undefined;

  readonly usdToLkr = 320;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
  ) {}

  ngOnInit() {
    // the :id typed in the URL arrives as text, so convert it
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.getProductById(this.productId);
  }

  addToCart(qty: string) {
    if (this.product) {
      this.productService.addToCart(this.product.name, Number(qty) || 1);
    }
  }
}
