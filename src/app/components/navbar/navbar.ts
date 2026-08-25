import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  // Two-way bound to the search box in the template
  searchTerm: string = '';

  // Sends the current search text up to App
  @Output() searchChange = new EventEmitter<string>();

  constructor(private productService: ProductService) {}

  // Module 05 - the count comes from the shared service, not from a parent
  get cartCount(): number {
    return this.productService.getCart().length;
  }

  onSearchChange() {
    this.searchChange.emit(this.searchTerm);
  }

  clearSearch() {
    this.searchTerm = '';
    this.searchChange.emit('');
  }
}
