import { Component, EventEmitter, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from "../product-card/product-card";
import { Product } from '../../models/products/product.model';
import { Subscription } from 'rxjs';
import { Search } from '../../services/search';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit, OnChanges, OnDestroy {

  @Output() addToCart = new EventEmitter<string>();


  ngOnChanges(changes: SimpleChanges) {
    console.log('productName changed');
  }


  onAddToCart(productName: string) {
    console.log(`${productName} added`);
    this.addToCart.emit(productName);
  }

  products: Product[] =[]

  filteredProducts = signal<Product[]>([...this.products]);

  private subscription!: Subscription;

  constructor(
    private searchService: Search,
    private productService : ProductService
  ) { }

  ngOnInit() {
    this.productService.getProducts().subscribe((p) => {
      this.products = p;
      this.filteredProducts.set([...this.products]);
    });

    this.subscription = this.searchService.searchTerm$.subscribe((term) => {
      this.filteredProducts.set(
        this.products.filter((product) =>
          product.name.toLowerCase().includes(term.toLowerCase())
        )
      );
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
