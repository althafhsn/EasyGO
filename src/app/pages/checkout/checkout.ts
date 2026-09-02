import { Component, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { emailsMatch, notBlank, phoneValidator } from '../../validators/form-validators';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  submitted = signal(false);
  placedOrder = signal<any>(null);

  // The whole form model, built in TypeScript with FormBuilder
  checkoutForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
  ) {
    this.checkoutForm = this.fb.group({
      // a nested group, with a cross-field rule attached to the group itself
      customer: this.fb.group(
        {
          name: ['', [Validators.required, Validators.minLength(3)]],
          email: ['', [Validators.required, Validators.email]],
          confirmEmail: ['', [Validators.required]],
          phone: ['', [Validators.required, phoneValidator()]],
        },
        { validators: emailsMatch },
      ),

      address: this.fb.group({
        city: ['', Validators.required],
        line1: ['', [Validators.required, notBlank()]],
        postcode: ['', [Validators.required, Validators.pattern(/^[0-9]{5}$/)]],
      }),

      // a growable list - starts empty, the user adds rows
      extraContacts: this.fb.array([]),

      notes: [''],
    });
  }

  // Short getters so the template stays readable
  get customer(): FormGroup {
    return this.checkoutForm.get('customer') as FormGroup;
  }

  get address(): FormGroup {
    return this.checkoutForm.get('address') as FormGroup;
  }

  get extraContacts(): FormArray {
    return this.checkoutForm.get('extraContacts') as FormArray;
  }

  get cartItems() {
    return this.productService.getCartItems();
  }

  get totalItems(): number {
    return this.productService.getCart().length;
  }

  addContact() {
    this.extraContacts.push(
      this.fb.group({
        name: ['', Validators.required],
        phone: ['', [Validators.required, phoneValidator()]],
      }),
    );
  }

  removeContact(index: number) {
    this.extraContacts.removeAt(index);
  }

  placeOrder() {
    this.submitted.set(true);

    if (this.checkoutForm.invalid) {
      // show every message at once instead of waiting for each field to be touched
      this.checkoutForm.markAllAsTouched();
      return;
    }

    console.log('Order placed:', this.checkoutForm.value);
    this.placedOrder.set(this.checkoutForm.value);

    this.productService.clearCart();
    this.checkoutForm.reset();
    this.extraContacts.clear();
    this.submitted.set(false);
  }
}
