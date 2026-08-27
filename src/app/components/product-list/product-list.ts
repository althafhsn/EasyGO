import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductCard } from "../product-card/product-card";
import { Product, ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, DatePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  readonly today = new Date();

  products: Product[] = [];

  // whatever is in the URL after ?category=
  category = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
  ) {}

  ngOnInit() {
    this.products = this.productService.getProducts();

    // query parameters can change while this component stays on screen,
    // so read them from the stream rather than from a snapshot
    this.route.queryParamMap.subscribe((params) => {
      this.category = params.get('category') ?? '';
    });
  }

  get filteredProducts(): Product[] {
    return this.productService.filterProducts(this.category);
  }
}
