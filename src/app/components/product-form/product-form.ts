import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { Product } from '../../models/products/product.model';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  productId = signal<number | null>(null);
  submitting = signal(false);
  errorMessage = signal('');

  productForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    price: [0, [Validators.required, Validators.min(0)]],
    imageUrl: [''],
  });

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.productId.set(id);
      this.productService.getProductById(id).subscribe((product) => {
        this.productForm.patchValue({
          name: product.name,
          description: product.description ?? '',
          price: product.price,
          imageUrl: product.imageUrl ?? '',
        });
      });
    }
  }

  submit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');

    const id = this.productId();
    const value = this.productForm.value;

    const request = 
    id
      ? this.productService.updateProduct(id, {
          name: value.name!,
          description: value.description || undefined,
          price: value.price!,
          imageUrl: value.imageUrl || '',
        })
      :
       this.productService.addProduct({
          name: value.name!,
          description: value.description || undefined,
          price: value.price!,
          imageUrl: value.imageUrl || undefined,
        } as Omit<Product, 'id'>);

    request.subscribe({
      next: (product) => {
        this.submitting.set(false);
        this.router.navigate(['/products', product?.id ?? id]);
      },
      error: (err) => {
        this.submitting.set(false);
        this.errorMessage.set('Something went wrong. Please try again.');
      },
    });
    this.productForm.reset();
  }
}
