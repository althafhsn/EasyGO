import { Component, inject } from '@angular/core';
import { FormsModule, NgForm, FormBuilder, FormControl, FormArray, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';


@Component({
  selector: 'app-user',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

  private fb = inject(FormBuilder);

  contact = { name: '', email: '', message: '', additionalInfo: '' };
  
  submitForm(form: NgForm) {
    console.log('Form submitted:', form.value);
    form.reset();
  }
  
  checkoutForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.email, Validators.required]],
    phone: ['', [Validators.required, this.phoneValidator]],
    city: [''],
    address: [''],
  });


  phoneValidator(control: FormControl) {
    const phonePattern = /^\d{10}$/;
    if (!control.value) {
      return null; // required validator handles empty values
    }
    return phonePattern.test(control.value) ? null : { invalidPhone: true };
  }
//  checkoutForm1 = new FormGroup({
//     name: new FormControl(''),
//     email: new FormControl(''),
//     phone: new FormControl(''),
//     city: new FormControl(''),
//     address: new FormControl(''),
//   });
  submitCheckoutForm() {
    console.log('Checkout form submitted:', this.checkoutForm.value);
  }

  newsletterEmail = new FormControl('', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]);

  submitNewsletter() {
    console.log('Newsletter email is valid:', this.newsletterEmail.valid);
    console.log('Newsletter email is touched:', this.newsletterEmail.touched);
    console.log('Newsletter email submitted:', this.newsletterEmail.value);
    this.newsletterEmail.reset();

  }

  // Simple FormArray example: a dynamic list of phone numbers
  phoneNumbers = new FormArray([
    new FormControl(''),
  ]);

  addPhone() {
    this.phoneNumbers.push(new FormControl(''));
  }

  removePhone(index: number) {
    this.phoneNumbers.removeAt(index);
  }

  submitPhoneNumbers() {
    console.log('Phone numbers submitted:', this.phoneNumbers.value);
  }


}
