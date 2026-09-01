import { DatePipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductCard } from "../product-card/product-card";
import { Product } from '../../models/product';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, DatePipe, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  readonly today = new Date();

  // signals, because these are filled when the HTTP response arrives -
  // long after the click that started it
  products = signal<Product[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  category = signal('');

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
  ) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      this.category.set(params.get('category') ?? '');
    });

    this.loadProducts();
  }

  loadProducts() {
    this.loading.set(true);
    this.errorMessage.set('');

    this.productService.getProducts().subscribe({
      next: (result) => {
        this.products.set(result.items);
        this.loading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          error.status === 401
            ? 'You are not logged in. Log in to load your products.'
            : 'Could not reach the API. Check your connection and try again.',
        );
        this.loading.set(false);
      },
    });
  }

  // filtering what has already been loaded stays on the page
  filteredProducts(): Product[] {
    const query = this.productService.getSearchTerm().toLowerCase().trim();
    const category = this.category();

    return this.products().filter((product) => {
      const matchesSearch = !query || product.name.toLowerCase().includes(query);
      const matchesCategory = !category || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }
}
