import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// A custom validator is just a function: null means fine, an object means broken.
export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value ?? '';

    // 10 digits, nothing else
    return /^[0-9]{10}$/.test(value) ? null : { phone: true };
  };
}

// Rejects a value that is only spaces
export function notBlank(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value ?? '').trim();

    return value.length > 0 ? null : { notBlank: true };
  };
}

// Cross-field: this one goes on the GROUP, because a control cannot see its siblings
export const emailsMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const email = group.get('email')?.value;
  const confirmEmail = group.get('confirmEmail')?.value;

  return email === confirmEmail ? null : { emailsMismatch: true };
};
