import { DatePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ProductCard } from "../product-card/product-card";
import { Product, ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, DatePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  // Search text handed down from App (which got it from the Navbar)
  @Input() searchTerm: string = '';

  readonly today = new Date();

  products: Product[] = [];

  // Angular creates ProductService and hands it in - no "new" anywhere
  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.products = this.productService.getProducts();
    console.log('Product List initialized with', this.products.length, 'products');
  }

  // The filtering logic lives in the service now
  get filteredProducts(): Product[] {
    return this.productService.searchProducts(this.searchTerm);
  }
}
