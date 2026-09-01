import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, UpperCasePipe, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {

  productId = 0;
  imageFailed = signal(false);

  // filled when the response arrives, so both are signals
  product = signal<Product | undefined>(undefined);
  loading = signal(false);

  readonly usdToLkr = 320;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
  ) {}

  ngOnInit() {
    // the :id typed in the URL arrives as text, so convert it
    this.productId = Number(this.route.snapshot.paramMap.get('id'));

    this.loading.set(true);
    this.productService.getProductById(this.productId).subscribe((product) => {
      this.product.set(product);
      this.loading.set(false);
    });
  }

  addToCart(qty: string) {
    const product = this.product();
    if (product) {
      this.productService.addToCart(product.name, Number(qty) || 1);
    }
  }
}
