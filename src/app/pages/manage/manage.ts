import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductRequest } from '../../models/product';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-manage',
  imports: [FormsModule],
  templateUrl: './manage.html',
  styleUrl: './manage.css',
})
export class Manage implements OnInit {

  // signals: all three are set from inside subscribe callbacks
  products = signal<Product[]>([]);
  message = signal('');
  errorMessage = signal('');

  // the form. editingId is 0 when adding, or the id being edited
  editingId = 0;
  form: ProductRequest = { name: '', description: '', price: 0, imageUrl: '' };

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (result) => this.products.set(result.items),
      error: () => this.errorMessage.set('Could not load your products. Are you logged in?'),
    });
  }

  onSubmit() {
    this.message.set('');
    this.errorMessage.set('');

    const payload: ProductRequest = {
      name: this.form.name,
      description: this.form.description,
      price: Number(this.form.price),
    };

    // the API rejects an empty imageUrl, so only send it when there is one
    if (this.form.imageUrl?.trim()) {
      payload.imageUrl = this.form.imageUrl.trim();
    }

    const request = this.editingId
      ? this.productService.updateProduct(this.editingId, payload)
      : this.productService.createProduct(payload);

    request.subscribe({
      next: (saved) => {
        this.message.set(this.editingId ? `Updated ${saved.name}.` : `Created ${saved.name}.`);
        this.resetForm();
        this.loadProducts();
      },
      error: (error) => this.errorMessage.set(this.readError(error)),
    });
  }

  onEdit(product: Product) {
    this.editingId = product.id;
    this.form = {
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
    };
  }

  onDelete(product: Product) {
    this.productService.deleteProduct(product.id).subscribe({
      next: (response) => {
        this.message.set(response.message);
        // only remove it from the screen once the server confirms
        this.products.update((items) => items.filter((p) => p.id !== product.id));
      },
      error: (error) => this.errorMessage.set(this.readError(error)),
    });
  }

  resetForm() {
    this.editingId = 0;
    this.form = { name: '', description: '', price: 0, imageUrl: '' };
  }

  // a 400 from this API carries an errors object: { Name: ["The Name field is required."] }
  private readError(error: any): string {
    if (error.status === 400 && error.error?.errors) {
      return Object.values(error.error.errors).flat().join(' ');
    }
    if (error.status === 401) {
      return 'Your token is missing or expired. Log in again.';
    }
    return `Request failed (${error.status}).`;
  }
}
