import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  // Two-way bound to the search box in the template
  searchTerm: string = '';

  constructor(
    private productService: ProductService,
    private router: Router,
  ) {}

  // Module 05 - the count comes from the shared service, not from a parent
  get cartCount(): number {
    return this.productService.getCart().length;
  }

  onSearchChange() {
    this.productService.setSearchTerm(this.searchTerm);

    // searching only makes sense on the products page, so go there
    this.router.navigate(['/products']);
  }

  clearSearch() {
    this.searchTerm = '';
    this.productService.setSearchTerm('');
  }
}
